import { NextResponse } from "next/server";
import { createCheckoutSession, paymentSettings, readPayToken } from "@/lib/payments";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, isSameOrigin, logSecurityEvent } from "@/lib/request-guard";

/**
 * POST /api/checkout — the "Continue to secure checkout" button on a payment link.
 * Checks the signed link again, asks Stripe for a hosted checkout page and
 * sends the customer there. The amount comes only from the signed link.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const text = (message: string, status: number) =>
  new NextResponse(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/x-www-form-urlencoded")) {
    return text("Unsupported request.", 415);
  }
  if (!isSameOrigin(request)) {
    logSecurityEvent("checkout refused", "cross-origin");
    return text("This request was not sent from the payment page.", 403);
  }

  const limit = rateLimit(`checkout:${clientIp(request)}`, 10);
  if (!limit.ok) return text("Too many attempts. Please wait a few minutes and try again.", 429);

  const settings = paymentSettings();
  const form = new URLSearchParams((await request.text()).slice(0, 4000));
  const token = form.get("token") ?? "";
  const pay = readPayToken(token, settings.linkSecret);
  if (!pay) {
    logSecurityEvent("checkout refused", "invalid or expired payment link");
    return text("This payment link is not valid or has expired. Nothing has been charged.", 400);
  }

  if (settings.mode === "live-blocked") {
    console.error("[payments] A live Stripe key is set but PAYMENTS_ALLOW_LIVE is not \"yes\". Refusing to take a live payment.");
    return text("Online payment is not switched on. Nothing has been charged.", 503);
  }
  if (settings.mode === "off") return text("Online payment is not switched on. Nothing has been charged.", 503);

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const protocol = request.headers.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const url = await createCheckoutSession(pay, settings.secretKey, `${protocol}://${host}`, encodeURIComponent(token));
  if (!url) return text("The checkout could not be started. Nothing has been charged. Please try again shortly.", 502);

  return NextResponse.redirect(url, 303);
}
