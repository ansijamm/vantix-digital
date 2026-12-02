/**
 * Checks shared by every server route that accepts a form.
 */

/** The visitor's network address, as reported by the host. Used only for rate limiting. */
export function clientIp(request: Request): string {
  return (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
}

/**
 * true when the request was sent by a page of this website.
 * Blocks other websites from submitting our forms on a visitor's behalf (CSRF).
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      return false;
    }
    if (!host || originHost !== host) return false;
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return false;
  return true;
}

/** Records a refused request without storing anything personal. */
export function logSecurityEvent(event: string, detail = ""): void {
  console.warn(`[security] ${new Date().toISOString()} ${event}${detail ? ` (${detail})` : ""}`);
}
