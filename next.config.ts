import type { NextConfig } from "next";

/**
 * Security headers sent with every response.
 * They are plain HTTP headers, so they work on Vercel and on any other host
 * that runs `next start`.
 *
 * The Content Security Policy for PAGES is set per request in src/proxy.ts,
 * because it carries a random value that must change on every request.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/**
 * Where "Place an order" and "Ask a question" send what a visitor typed.
 *
 *   "netlify"  The site is hosted on Netlify. The browser sends each form to
 *              Netlify Forms, which keeps it in your Netlify dashboard and
 *              emails you. Chosen automatically during a Netlify build.
 *   "server"   Any other host, and your own computer. The site's own server
 *              routes save the form to a folder and email it (Resend).
 *
 * To force one, set NEXT_PUBLIC_FORM_BACKEND to "netlify" or "server".
 */
const formBackend = process.env.NEXT_PUBLIC_FORM_BACKEND ?? (process.env.NETLIFY === "true" ? "netlify" : "server");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_FORM_BACKEND: formBackend },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // API responses are data, never pages: they may load nothing at all.
      {
        source: "/api/:path*",
        headers: [{ key: "Content-Security-Policy", value: "default-src 'none'; frame-ancestors 'none'" }],
      },
    ];
  },
};

export default nextConfig;
