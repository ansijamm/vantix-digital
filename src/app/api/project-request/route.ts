import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { estimate, isValidConfig, normalizeConfig } from "@/lib/estimate";
import { deliverProjectRequest } from "@/lib/mailer";
import { isJpeg, uploadRules, validateBrief, validateContact } from "@/lib/project-request";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, isSameOrigin, logSecurityEvent } from "@/lib/request-guard";

/**
 * POST /api/project-request — receives the project builder.
 *
 * Protection, in order:
 *   1. Form uploads only, and a hard limit on the size of the whole request.
 *   2. Same-origin requests only.
 *   3. Rate limit per visitor address.
 *   4. Honeypot field and minimum fill time.
 *   5. Every choice is checked against the price list and the price is
 *      calculated again here. A total sent by the browser is never used.
 *   6. Pictures: count and size limits, JPEG only, checked by the first and
 *      last bytes of the file, renamed by the server. They are attached to the
 *      email and never saved where the website could serve or run them.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 4_200_000;
const MAX_PAYLOAD_CHARACTERS = 24_000;
const MIN_FILL_TIME_MS = 4000;

function reply(body: Record<string, unknown>, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  if (!contentType.startsWith("multipart/form-data")) return reply({ ok: false, error: "unsupported_media_type" }, 415);

  if (!isSameOrigin(request)) {
    logSecurityEvent("project-request refused", "cross-origin");
    return reply({ ok: false, error: "forbidden" }, 403);
  }

  const declared = Number(request.headers.get("content-length"));
  if (!Number.isFinite(declared) || declared <= 0) return reply({ ok: false, error: "length_required" }, 411);
  if (declared > MAX_REQUEST_BYTES) {
    logSecurityEvent("project-request refused", "request too large");
    return reply({ ok: false, error: "payload_too_large" }, 413);
  }

  const ip = clientIp(request);
  const limit = rateLimit(`project:${ip}`, 4);
  if (!limit.ok) return reply({ ok: false, error: "rate_limited" }, 429, { "Retry-After": String(limit.retryAfter) });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply({ ok: false, error: "invalid_form" }, 400);
  }

  const raw = form.get("payload");
  if (typeof raw !== "string" || raw.length > MAX_PAYLOAD_CHARACTERS) return reply({ ok: false, error: "invalid_form" }, 400);

  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    payload = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "invalid_form" }, 400);
  }

  // Honeypot: a filled hidden field is a bot, which is told "ok" and ignored.
  if (typeof payload.referral_code === "string" && payload.referral_code.trim() !== "") return reply({ ok: true });

  const elapsed = typeof payload.elapsed === "number" && Number.isFinite(payload.elapsed) ? payload.elapsed : 0;
  if (elapsed < MIN_FILL_TIME_MS) return reply({ ok: false, error: "too_fast" }, 400);

  // Choices: only values that exist in the price list are accepted.
  if (!isValidConfig(payload.config)) return reply({ ok: false, error: "validation", fieldErrors: {} }, 422);
  const { config } = normalizeConfig(payload.config);

  const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);
  const brief = validateBrief(isRecord(payload.brief) ? payload.brief : {});
  const contact = validateContact(isRecord(payload.contact) ? payload.contact : {});
  const fieldErrors = { ...brief.errors, ...contact.errors };
  if (Object.keys(fieldErrors).length > 0) return reply({ ok: false, error: "validation", fieldErrors }, 422);

  // Pictures
  const entries = form.getAll("references");
  if (entries.length > uploadRules.maxFiles) {
    logSecurityEvent("upload refused", "too many files");
    return reply({ ok: false, error: "invalid_upload" }, 422);
  }

  const pictures: { filename: string; bytes: Buffer }[] = [];
  for (const entry of entries) {
    if (typeof entry === "string") return reply({ ok: false, error: "invalid_upload" }, 422);
    if (entry.size === 0 || entry.size > uploadRules.maxBytes || entry.type !== "image/jpeg") {
      logSecurityEvent("upload refused", `type ${entry.type.slice(0, 40) || "none"}, ${entry.size} bytes`);
      return reply({ ok: false, error: "invalid_upload" }, 422);
    }
    const bytes = Buffer.from(await entry.arrayBuffer());
    if (!isJpeg(bytes)) {
      logSecurityEvent("upload refused", "content is not a JPEG picture");
      return reply({ ok: false, error: "invalid_upload" }, 422);
    }
    // The name the visitor's device gave the file is ignored. The server names it.
    pictures.push({ filename: `reference-${pictures.length + 1}.jpg`, bytes });
  }

  const now = new Date();
  const reference = `VD-${now.toISOString().slice(2, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;

  const delivery = await deliverProjectRequest(
    { reference, config, estimate: estimate(config), brief: brief.data, contact: contact.data },
    pictures,
    { receivedAt: now.toISOString(), ip, userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300) },
  );

  switch (delivery.status) {
    case "sent":
      return reply({ ok: true, reference, delivery: "sent" });
    case "logged":
      return reply({ ok: true, reference, delivery: "logged" });
    case "not_configured":
      return reply({ ok: false, error: "not_configured" }, 503);
    default:
      return reply({ ok: false, error: "delivery_failed" }, 502);
  }
}
