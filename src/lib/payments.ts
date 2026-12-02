import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Payments. Server-side only.
 *
 * HOW IT WORKS
 * 1. After a customer accepts a written quote, you create a payment link for
 *    the agreed amount:   npm run pay-link -- --ref VD-000000-ABC123 --amount 600 --label "Deposit"
 * 2. The link carries the reference, amount and expiry, signed with
 *    PAYMENT_LINK_SECRET. Nobody can change the amount without breaking the signature.
 * 3. The customer opens the link and is sent to Stripe's own checkout page.
 *    Card details are typed on stripe.com and never touch this website.
 * 4. Stripe tells this website the payment succeeded through a signed message
 *    (webhook). Only that message is trusted, never the customer's browser.
 *
 * SAFETY SWITCHES
 * - No STRIPE_SECRET_KEY: payments are off and the pay page says so.
 * - A test key (sk_test_...): test mode. No real money can move.
 * - A live key (sk_live_...): refused unless PAYMENTS_ALLOW_LIVE is set to "yes".
 *   Live payments are a decision for the owners, made on purpose.
 */

export type PayRequest = {
  /** Project reference, for example VD-261201-ABC123. */
  ref: string;
  /** Amount in cents. */
  amount: number;
  /** What the payment is for, shown on the checkout page. */
  label: string;
  /** Expiry, in seconds since 1970. */
  exp: number;
};

export type PaymentMode = "off" | "test" | "live" | "live-blocked";

export function paymentSettings() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim() || "";
  const linkSecret = process.env.PAYMENT_LINK_SECRET?.trim() || "";
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim() || "";

  let mode: PaymentMode = "off";
  if (secretKey.startsWith("sk_test_") || secretKey.startsWith("rk_test_")) mode = "test";
  else if (secretKey) mode = process.env.PAYMENTS_ALLOW_LIVE === "yes" ? "live" : "live-blocked";

  return { secretKey, linkSecret, webhookSecret, mode };
}

const sign = (body: string, secret: string) => createHmac("sha256", secret).update(body).digest("base64url");

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createPayToken(request: PayRequest, secret: string): string {
  const body = Buffer.from(JSON.stringify(request)).toString("base64url");
  return `${body}.${sign(body, secret)}`;
}

/** Returns the payment request if the link is genuine and has not expired, otherwise null. */
export function readPayToken(token: string, secret: string): PayRequest | null {
  if (!secret || token.length > 1200) return null;
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined) return null;
  if (!safeEqual(signature, sign(body, secret))) return null;

  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Partial<PayRequest>;
    if (typeof data.ref !== "string" || !/^[A-Z0-9-]{4,40}$/.test(data.ref)) return null;
    if (typeof data.amount !== "number" || !Number.isInteger(data.amount) || data.amount < 100 || data.amount > 5_000_000) return null;
    if (typeof data.label !== "string" || data.label.length < 1 || data.label.length > 80) return null;
    if (typeof data.exp !== "number" || data.exp * 1000 < Date.now()) return null;
    return { ref: data.ref, amount: data.amount, label: data.label, exp: data.exp };
  } catch {
    return null;
  }
}

/**
 * Asks Stripe for a hosted checkout page and returns its address.
 * The idempotency key means that pressing the button twice, or a retry after a
 * network hiccup, reuses the same checkout instead of creating a second one.
 */
export async function createCheckoutSession(request: PayRequest, secretKey: string, origin: string, token: string): Promise<string | null> {
  const form = new URLSearchParams({
    mode: "payment",
    success_url: `${origin}/pay/thanks?ref=${encodeURIComponent(request.ref)}`,
    cancel_url: `${origin}/pay/${token}`,
    client_reference_id: request.ref,
    "metadata[reference]": request.ref,
    "payment_intent_data[description]": `${request.label} (${request.ref})`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(request.amount),
    "line_items[0][price_data][product_data][name]": `Vantlix Digital: ${request.label}`,
  });

  try {
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Idempotency-Key": `checkout-${request.ref}-${request.amount}-${request.exp}`,
      },
      body: form,
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await response.json().catch(() => null)) as { url?: string; error?: { message?: string } } | null;
    if (!response.ok || !body?.url) {
      console.error(`[payments] Stripe did not create a checkout (HTTP ${response.status}): ${body?.error?.message?.slice(0, 200) ?? "no detail"}`);
      return null;
    }
    // Only ever send the customer to Stripe's own checkout.
    return body.url.startsWith("https://checkout.stripe.com/") ? body.url : null;
  } catch (error) {
    console.error("[payments] Could not reach Stripe:", error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * Checks that a webhook message really came from Stripe.
 * Stripe signs "<timestamp>.<body>" with the webhook secret. Messages older
 * than five minutes are refused, which stops a captured message being replayed.
 */
export function verifyStripeSignature(payload: string, header: string | null, secret: string, toleranceSeconds = 300): boolean {
  if (!header || !secret) return false;
  const parts = header.split(",").map((part) => part.trim().split("="));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value);
  if (!timestamp || signatures.length === 0) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!Number.isFinite(age) || age > toleranceSeconds) return false;

  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");
  return signatures.some((signature) => safeEqual(signature, expected));
}
