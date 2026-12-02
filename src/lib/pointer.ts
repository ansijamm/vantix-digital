import { useSyncExternalStore, type PointerEvent } from "react";

/**
 * Pointer handler for ".spot" surfaces. Stores the cursor position on the
 * element as --mx / --my so CSS can draw a highlight that follows the cursor.
 */
export function trackPointer(event: PointerEvent<HTMLElement>): void {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/** true when the CSS media query matches. Always false while rendering on the server. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
