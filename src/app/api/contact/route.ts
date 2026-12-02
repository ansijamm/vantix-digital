import { NextResponse } from "next/server";
import { validateInquiry } from "@/lib/inquiry";
import { deliverInquiry } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

/**
 * POST /api/contact — receives the inquiry form.
 *
 * Protection, in order:
 *   1. JSON only, small bodies only.
 *   2. Same-origin requests only.
 *   3. Rate limit per visitor address.
 *   4. Honeypot field and minimum fill time (stops simple bots).
 *   5. Full server-side validation (never trusts the browser).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_CHARACTERS = 16_000;
const MIN_FILL_TIME_MS = 1500;

function reply(body: Record<string, unknown>, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return reply({ ok: false, error: "unsupported_media_type" }, 415);
  }

  // Only accept submissions made from this website's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = "";
    }
    if (!host || originHost !== host) return reply({ ok: false, error: "forbidden" }, 403);
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return reply({ ok: false, error: "forbidden" }, 403);

  const ip = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) return reply({ ok: false, error: "rate_limited" }, 429, { "Retry-After": String(limit.retryAfter) });

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARACTERS) return reply({ ok: false, error: "payload_too_large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "invalid_json" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply({ ok: false, error: "invalid_json" }, 400);
  const input = body as Record<string, unknown>;

  // Honeypot: people never see this field. A filled one is a bot, which is told "ok" and ignored.
  if (typeof input.referral_code === "string" && input.referral_code.trim() !== "") return reply({ ok: true });

  // Nobody fills a real inquiry in under a second and a half.
  const elapsed = typeof input.elapsed === "number" && Number.isFinite(input.elapsed) ? input.elapsed : 0;
  if (elapsed < MIN_FILL_TIME_MS) return reply({ ok: false, error: "too_fast" }, 400);

  const result = validateInquiry(input);
  if (!result.ok) return reply({ ok: false, error: "validation", fieldErrors: result.errors }, 422);

  const delivery = await deliverInquiry(result.data, {
    receivedAt: new Date().toISOString(),
    ip,
    userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
  });

  switch (delivery.status) {
    case "sent":
      return reply({ ok: true, delivery: "sent" });
    case "logged":
      return reply({ ok: true, delivery: "logged" });
    case "not_configured":
      return reply({ ok: false, error: "not_configured" }, 503);
    default:
      return reply({ ok: false, error: "delivery_failed" }, 502);
  }
}
