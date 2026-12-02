"use client";

import { useEffect } from "react";
import { site } from "@/content/site";
import type { ThemeId } from "@/content/themes";
import { scrollState } from "@/lib/scroll";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ThemeDemo } from "./ThemeDemo";

/**
 * A theme example shown at the full size of the screen, as a visitor of that
 * website would see it. A slim bar on top leads back to Vantix Digital.
 */
export function LiveExample({ id, name }: { id: ThemeId; name: string }) {
  // The Vantix Digital page underneath must not scroll while the example is open.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    scrollState.lenis?.stop();
    return () => {
      root.style.overflow = previous;
      scrollState.lenis?.start();
    };
  }, []);

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[85] flex flex-col bg-[#0c0c0e]">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-ink px-3 py-2 sm:px-5">
        <TransitionLink href={`/themes/${id}`} className="link-line inline-flex min-w-0 items-center gap-2.5 text-[0.8125rem] text-platinum hover:text-snow">
          <svg className="shrink-0" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M14 5H2M5.5 1.25 1.75 5 5.5 8.75" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="truncate">
            <span className="hidden sm:inline">Back to </span>
            {name}
          </span>
        </TransitionLink>
        <p className="hidden text-xs text-ash md:block">Example with sample content, by {site.name}</p>
        <div className="flex shrink-0 items-center gap-2">
          <TransitionLink href={`${site.ask.href}?about=${id}`} className="btn btn--ghost hidden px-4 py-2 text-xs sm:inline-flex">
            {site.ask.label}
          </TransitionLink>
          <TransitionLink href={`${site.cta.href}?theme=${id}`} className="btn btn--primary px-4 py-2 text-xs">
            {site.cta.label}
          </TransitionLink>
        </div>
      </div>

      <div data-demo-scroll tabIndex={0} role="region" aria-label={`${name} example website`} className="@container min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
        <ThemeDemo id={id} />
      </div>
    </div>
  );
}
