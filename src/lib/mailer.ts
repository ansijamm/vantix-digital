import { formatPrice } from "@/content/pricing";
import { site } from "@/content/site";
import { getTheme } from "@/content/themes";
import type { Estimate, ProjectConfig } from "./estimate";
import type { Inquiry } from "./inquiry";
import type { ProjectBrief, ProjectContact } from "./project-request";
import { saveSubmission, type SubmissionKind } from "./store";

/**
 * Receives validated inquiries and orders. Server-side only.
 *
 * Every submission goes down two independent paths:
 *   1. It is SAVED on the server (see store.ts).
 *   2. It is EMAILED to you through Resend, when RESEND_API_KEY and
 *      CONTACT_TO_EMAIL are set.
 *
 * The customer is told "received" only if at least one of the two worked.
 * If neither worked, the customer sees an honest error and your email address.
 * Nothing is ever reported as received when it was not.
 *
 * No email SDK is used: to change provider, replace `sendEmail`.
 */

export type Delivery =
  | { status: "received"; saved: boolean; emailed: boolean }
  | { status: "not_configured" }
  | { status: "failed" };

type Meta = { receivedAt: string; ip: string; userAgent: string };
type Attachment = { filename: string; bytes: Buffer };
type Email = { subject: string; replyTo: string; text: string; html: string; attachments?: Attachment[] };

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const table = (rows: [string, string][]) =>
  `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 18px 4px 0;color:#666;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>`;

const wrap = (title: string, body: string) =>
  `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#111"><h2 style="font-size:18px;margin:0 0 16px">${escapeHtml(title)}</h2>${body}</div>`;

function emailSettings() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim(),
    to: process.env.CONTACT_TO_EMAIL?.trim(),
    from: process.env.CONTACT_FROM_EMAIL?.trim() || `${site.name} <onboarding@resend.dev>`,
  };
}

async function sendEmail(apiKey: string, to: string, from: string, email: Email): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
        html: email.html,
        attachments: email.attachments?.map((file) => ({ filename: file.filename, content: file.bytes.toString("base64") })),
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (response.ok) return true;

    const detail = await response.text().catch(() => "");
    console.error(`[mail] Resend rejected the email (HTTP ${response.status}): ${detail.slice(0, 300)}`);
    return false;
  } catch (error) {
    console.error("[mail] Could not reach Resend:", error instanceof Error ? error.message : error);
    return false;
  }
}

/** Saves the submission and emails it. Reports honestly which of the two worked. */
async function receive(kind: SubmissionKind, reference: string, record: Record<string, unknown>, email: Email): Promise<Delivery> {
  const saved = await saveSubmission(kind, reference, record, email.attachments);

  const { apiKey, to, from } = emailSettings();
  const emailConfigured = Boolean(apiKey && to);
  const emailed = emailConfigured ? await sendEmail(apiKey as string, to as string, from, email) : false;

  if (saved || emailed) {
    console.info(`[inbox] ${kind} ${reference} received (saved: ${saved ? "yes" : "no"}, emailed: ${emailed ? "yes" : "no"})`);
    return { status: "received", saved, emailed };
  }

  if (!emailConfigured) {
    console.error(`[inbox] ${kind} ${reference} LOST: it could not be saved on this server and email is not configured.`);
    return { status: "not_configured" };
  }
  console.error(`[inbox] ${kind} ${reference} LOST: it could not be saved and the email could not be sent.`);
  return { status: "failed" };
}

/* ------------------------------------------------------------------ */
/* Ask a question (contact form)                                       */
/* ------------------------------------------------------------------ */

export async function deliverInquiry(reference: string, inquiry: Inquiry, meta: Meta): Promise<Delivery> {
  const rows: [string, string][] = [
    ["Reference", reference],
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company || "Not given"],
    ["Needs", inquiry.service || "Not given"],
    ["Timeline", inquiry.timeline || "Not given"],
    ["Message", inquiry.message],
    ["Received", meta.receivedAt],
  ];

  return receive(
    "inquiries",
    reference,
    { kind: "inquiry", reference, ...meta, inquiry },
    {
      subject: `New question ${reference}: ${inquiry.name}`,
      replyTo: inquiry.email,
      text: [`New question from the ${site.name} website`, "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n"),
      html: wrap("New question", table(rows) + `<p style="margin:24px 0 0;font-size:12px;color:#888">Reply to this email to answer ${escapeHtml(inquiry.name)} directly.</p>`),
    },
  );
}

/* ------------------------------------------------------------------ */
/* Payments                                                            */
/* ------------------------------------------------------------------ */

/** Tells you a payment arrived. Called after Stripe's signed message has been verified. */
export async function deliverPaymentNotice(payment: {
  reference: string;
  amountCents: number;
  currency: string;
  live: boolean;
  eventId: string;
}): Promise<Delivery> {
  const amount = `${(payment.amountCents / 100).toFixed(2)} ${payment.currency.toUpperCase()}`;
  const rows: [string, string][] = [
    ["Project reference", payment.reference],
    ["Amount", amount],
    ["Mode", payment.live ? "LIVE" : "TEST (no real money)"],
    ["Stripe event", payment.eventId],
  ];
  return receive(
    "payments",
    payment.eventId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 60) || "event",
    { kind: "payment", receivedAt: new Date().toISOString(), ...payment },
    {
      subject: `${payment.live ? "Payment received" : "TEST payment"}: ${payment.reference} (${amount})`,
      replyTo: emailSettings().to ?? site.email,
      text: [`A payment was completed through the ${site.name} website.`, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", "Check your Stripe dashboard before starting work."].join("\n"),
      html: wrap("Payment completed", table(rows) + `<p style="margin:24px 0 0;font-size:12px;color:#888">Check your Stripe dashboard before starting work.</p>`),
    },
  );
}

/* ------------------------------------------------------------------ */
/* Place an order (project builder)                                    */
/* ------------------------------------------------------------------ */

export type ProjectRequest = {
  reference: string;
  config: ProjectConfig;
  estimate: Estimate;
  brief: ProjectBrief;
  contact: ProjectContact;
};

export async function deliverProjectRequest(request: ProjectRequest, pictures: Attachment[], meta: Meta): Promise<Delivery> {
  const { reference, config, estimate, brief, contact } = request;
  const theme = getTheme(config.theme)?.name ?? config.theme;
  const liked = brief.likedThemes.map((id) => getTheme(id)?.name ?? id).join(", ");

  const who: [string, string][] = [
    ["Reference", reference],
    ["Name", contact.name],
    ["Email", contact.email],
    ["Business", contact.company || "Not given"],
    ["Phone", contact.phone || "Not given"],
  ];
  const what: [string, string][] = [
    ["Website type", config.websiteType],
    ["Theme", theme],
    ["Pages", String(config.pages)],
    ["Design level", config.designLevel],
    ["Delivery", config.timeline],
  ];
  const price: [string, string][] = [
    ...estimate.lines.map((item): [string, string] => [item.label, item.amount === 0 ? "Included" : formatPrice(item.amount)]),
    ["Subtotal", formatPrice(estimate.subtotal)],
    ...estimate.adjustments.map((item): [string, string] => [item.label, formatPrice(item.amount)]),
    ["Estimated total", estimate.customQuote ? `CUSTOM QUOTE NEEDED (selections: ${formatPrice(estimate.total)})` : formatPrice(estimate.total)],
    ...estimate.monthly.map((item): [string, string] => [item.label, `${formatPrice(item.amount)} per month`]),
    ...estimate.notices.map((notice): [string, string] => ["Note", notice]),
  ];
  const vision: [string, string][] = [
    ["Business and goals", brief.business],
    ["Look and feel", brief.look || "Not given"],
    ["Liked examples", liked || "None chosen"],
    ["Websites they like", brief.links.join("\n") || "None given"],
    ["Likes and dislikes", brief.likes || "Not given"],
    ["Other requests", brief.requests || "Not given"],
    ["Pictures attached", String(pictures.length)],
    ["Received", meta.receivedAt],
  ];

  const section = (title: string, rows: [string, string][]) => [title.toUpperCase(), ...rows.map(([label, value]) => `${label}: ${value}`), ""];
  const html =
    table(who) +
    `<h3 style="font-size:15px;margin:22px 0 6px">Order</h3>${table(what)}` +
    `<h3 style="font-size:15px;margin:22px 0 6px">Preliminary estimate (calculated by the website, not yet a quote)</h3>${table(price)}` +
    `<h3 style="font-size:15px;margin:22px 0 6px">Their vision</h3>${table(vision)}` +
    `<p style="margin:24px 0 0;font-size:12px;color:#888">Reply to this email to answer ${escapeHtml(contact.name)} directly. Links were typed by the customer: check an address before opening it.</p>`;

  return receive(
    "orders",
    reference,
    { kind: "order", ...meta, reference, contact, config, estimate, brief, pictures: pictures.map((file) => file.filename) },
    {
      subject: `New order ${reference}: ${contact.name}`,
      replyTo: contact.email,
      text: [...section("Customer", who), ...section("Order", what), ...section("Preliminary estimate", price), ...section("Their vision", vision)].join("\n"),
      html: wrap(`New order ${reference}`, html),
      attachments: pictures,
    },
  );
}
