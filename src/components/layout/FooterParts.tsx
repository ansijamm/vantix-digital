"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "@/lib/scroll";

/** The oversized VANTLIX type at the bottom of the page. It rises as the footer scrolls in. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-footer-wordmark]",
        { yPercent: 38, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    }, ref);
    return () => media.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="mt-20 overflow-hidden pb-10 md:mt-28">
      <div data-footer-wordmark className="wordmark wordmark--dim" />
    </div>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      className="link-line inline-flex items-center gap-2 self-start text-ash hover:text-snow sm:self-auto"
    >
      Back to top
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none" aria-hidden="true">
        <path d="M5 12V1.5M1.25 5 5 1.25 8.75 5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </button>
  );
}

/** The year is read in the browser so it stays right without a redeploy. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
