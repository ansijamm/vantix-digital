import type Lenis from "lenis";

/**
 * Shared scroll state. `lenis` is set by <SmoothScroll /> when smooth scrolling
 * is active, and stays null for visitors who prefer reduced motion.
 */
export const scrollState: { lenis: Lenis | null } = { lenis: null };

/** Scroll progress of the hero (0 at the top, 1 once it has left the screen). */
export const heroState = { scroll: 0 };

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll to a position or to an element (CSS selector such as "#contact").
 * Uses the smooth scroller when it is running and native scrolling otherwise.
 */
export function scrollToTarget(target: number | string): void {
  if (typeof window === "undefined") return;
  const lenis = scrollState.lenis;
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

  if (typeof target === "number") {
    if (lenis) lenis.scrollTo(target, { force: true });
    else window.scrollTo({ top: target, behavior });
    return;
  }

  let element: HTMLElement | null = null;
  try {
    element = document.querySelector<HTMLElement>(target);
  } catch {
    element = null;
  }
  if (!element) return;

  if (lenis) lenis.scrollTo(element, { force: true });
  else element.scrollIntoView({ behavior, block: "start" });

  // Move keyboard and screen-reader focus to the section that was requested.
  if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
}
