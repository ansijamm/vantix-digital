"use client";

import { useState, type ReactNode } from "react";

type Device = "desktop" | "phone";

/**
 * A browser-style frame around a live theme example. Visitors can scroll it,
 * use it, and switch between desktop and phone width. The example inside
 * responds to the width of the frame, not of the page.
 */
export function DemoFrame({ address, children }: { address: string; children: ReactNode }) {
  const [device, setDevice] = useState<Device>("desktop");

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1.5 text-center font-mono text-xs text-ash">
          {address}
        </span>
        <div role="group" aria-label="Preview size" className="flex shrink-0 rounded-full border border-white/10 p-0.5">
          {(["desktop", "phone"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={device === option}
              onClick={() => setDevice(option)}
              className={`rounded-full px-3 py-1 text-xs capitalize transition-colors ${
                device === option ? "bg-snow text-ink" : "text-ash hover:text-snow"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#0c0c0e] sm:p-4">
        <div
          data-lenis-prevent
          data-demo-scroll
          tabIndex={0}
          role="region"
          aria-label="Live theme example. Scroll inside to explore it."
          className={`@container mx-auto h-[min(74vh,760px)] overflow-y-auto overflow-x-hidden overscroll-contain transition-[max-width] duration-700 ease-expo sm:rounded-lg ${
            device === "phone" ? "max-w-[390px]" : "max-w-full"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Scrolls to a section inside a theme example. */
export function scrollInDemo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
