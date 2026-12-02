import { NextResponse } from "next/server";
import { deliverPaymentNotice } from "@/lib/mailer";
import { paymentSettings, verifyStripeSignature } from "@/lib/payments";
import { logSecurityEvent } from "@/lib/request-guard";

/**
 * POST /api/stripe/webhook — Stripe reports a completed payment here.
 *
 * - The message is accepted only if its signature matches STRIPE_WEBHOOK_SECRET.
 * - Stripe may deliver the same event more than once. Each event id is acted on
 *   once; repeats are acknowledged and ignored.
 * - Nothing here moves money. It only tells you, by email, that a payment arrived.
 *   Your Stripe dashboard remains the record of truth.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const seen = new Map<string, number>();

function alreadyHandled(eventId: string): boolean {
  const now = Date.now();
  for (const [id, time] of seen) if (now - time > 24 * 60 * 60 * 1000) seen.delete(id);
  if (seen.has(eventId)) return true;
  seen.set(eventId, now);
  return false;
}

export async function POST(request: Request) {
  const { webhookSecret } = paymentSettings();
  if (!webhookSecret) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const payload = await request.text();
  if (payload.length > 200_000) return NextResponse.json({ ok: false }, { status: 413 });

  if (!verifyStripeSignature(payload, request.headers.get("stripe-signature"), webhookSecret)) {
    logSecurityEvent("webhook refused", "bad or missing Stripe signature");
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 400 });
  }

  let event: { id?: string; type?: string; livemode?: boolean; data?: { object?: Record<string, unknown> } };
  try {
    event = JSON.parse(payload);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  if (typeof event.id !== "string" || typeof event.type !== "string") return NextResponse.json({ ok: false }, { status: 400 });

  if (alreadyHandled(event.id)) return NextResponse.json({ ok: true, duplicate: true });

  if (event.type === "checkout.session.completed") {
    const session = event.data?.object ?? {};
    if (session.payment_status === "paid") {
      await deliverPaymentNotice({
        reference: typeof session.client_reference_id === "string" ? session.client_reference_id.slice(0, 60) : "unknown",
        amountCents: typeof session.amount_total === "number" ? session.amount_total : 0,
        currency: typeof session.currency === "string" ? session.currency.slice(0, 5) : "usd",
        live: event.livemode === true,
        eventId: event.id,
      });
    }
  }

  return NextResponse.json({ ok: true });
}
