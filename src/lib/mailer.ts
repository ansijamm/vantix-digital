import { appendFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import type { Inquiry } from "./inquiry";

/**
 * Delivers a validated inquiry. Server-side only.
 *
 * - With RESEND_API_KEY and CONTACT_TO_EMAIL set, the inquiry is emailed
 *   through the Resend HTTP API. No SDK is used, so there is nothing to
 *   uninstall if you move to another email provider: replace `sendWithResend`.
 * - Without them, in local development only, the inquiry is appended to
 *   .data/inquiries.jsonl so the form can be tested without an email account.
 * - Without them in production, nothing is pretended: the caller is told the
 *   form is not configured and the visitor is shown your email address.
 */

export type Delivery = { status: "sent" } | { status: "logged" } | { status: "not_configured" } | { status: "failed" };

type Meta = { receivedAt: string; ip: string; userAgent: string };

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function rows(inquiry: Inquiry): [string, string][] {
  return [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company || "Not given"],
    ["Needs", inquiry.service || "Not given"],
    ["Timeline", inquiry.timeline || "Not given"],
  ];
}

async function sendWithResend(apiKey: string, to: string, from: string, inquiry: Inquiry, meta: Meta): Promise<Delivery> {
  const summary = rows(inquiry);
  const plain = [
    `New project inquiry from the ${site.name} website`,
    "",
    ...summary.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    inquiry.message,
    "",
    `Received: ${meta.receivedAt}`,
  ].join("\n");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#111">
<h2 style="font-size:18px;margin:0 0 16px">New project inquiry</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${summary
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 18px 4px 0;color:#666;vertical-align:top">${label}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:20px 0 6px;color:#666">Message</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(inquiry.message)}</p>
<p style="margin:24px 0 0;font-size:12px;color:#888">Received ${escapeHtml(meta.receivedAt)}. Reply to this email to answer ${escapeHtml(inquiry.name)} directly.</p>
</div>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `New project inquiry: ${inquiry.name}`,
        text: plain,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (response.ok) return { status: "sent" };

    const detail = await response.text().catch(() => "");
    console.error(`[contact] Resend rejected the email (HTTP ${response.status}): ${detail.slice(0, 300)}`);
    return { status: "failed" };
  } catch (error) {
    console.error("[contact] Could not reach Resend:", error instanceof Error ? error.message : error);
    return { status: "failed" };
  }
}

export async function deliverInquiry(inquiry: Inquiry, meta: Meta): Promise<Delivery> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || `${site.name} <onboarding@resend.dev>`;

  if (apiKey && to) return sendWithResend(apiKey, to, from, inquiry, meta);

  if (process.env.NODE_ENV !== "production") {
    const folder = join(process.cwd(), ".data");
    await mkdir(folder, { recursive: true });
    await appendFile(join(folder, "inquiries.jsonl"), JSON.stringify({ ...meta, ...inquiry }) + "\n", "utf8");
    console.info("[contact] Email is not configured. Inquiry saved to .data/inquiries.jsonl (development only).");
    return { status: "logged" };
  }

  console.error("[contact] RESEND_API_KEY and CONTACT_TO_EMAIL are not set, so the inquiry could not be delivered.");
  return { status: "not_configured" };
}
