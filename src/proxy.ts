import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs before every page request and attaches the Content Security Policy.
 *
 * The policy tells the browser exactly which scripts, styles, images and
 * connections this website is allowed to use. Each request gets a fresh random
 * "nonce"; only scripts carrying that nonce may run. If someone managed to
 * inject a script into a page, the browser would refuse to run it.
 *
 * (Next.js 16 calls this file "proxy". Earlier versions called it "middleware".)
 */
export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const development = process.env.NODE_ENV !== "production";

  // On Netlify's free plan, Netlify adds its own small script to every page (the
  // "Powered by Netlify" badge). It comes from this site's own address and carries
  // no nonce. The strictest setting below would block it, which would amount to
  // hiding the badge without paying for the plan that removes it. So on Netlify,
  // script files from this site's own address are allowed, plus scripts with the
  // nonce. Scripts from any other website stay blocked either way.
  const onNetlify = process.env.NEXT_PUBLIC_FORM_BACKEND === "netlify";

  const policy = [
    "default-src 'self'",
    // 'strict-dynamic' (used everywhere except Netlify): only scripts carrying the nonce may run,
    // and they may load the rest of the app's own code.
    `script-src 'self' 'nonce-${nonce}'${onNetlify ? "" : " 'strict-dynamic'"}${development ? " 'unsafe-eval'" : ""}`,
    // Animation libraries position elements with inline style attributes.
    "style-src 'self' 'unsafe-inline'",
    // blob: is used for the picture previews in the project builder, data: for the film-grain texture.
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "worker-src 'self' blob:",
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    // Forms post to this site. The payment button is then redirected to Stripe's hosted checkout.
    "form-action 'self' https://checkout.stripe.com",
    "frame-ancestors 'none'",
    ...(development ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only. Files, images and the API routes get their headers from next.config.ts.
      source: "/((?!api/|_next/static|_next/image|brand/|work-images/|.*\\.(?:svg|png|jpg|jpeg|webp|ico|txt|xml|webmanifest)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
