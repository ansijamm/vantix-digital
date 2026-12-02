"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import type { ThemeId } from "@/content/themes";
import { ChristmasDemo } from "./demos/ChristmasDemo";
import { EssentialDemo } from "./demos/EssentialDemo";
import { LuxuryDemo } from "./demos/LuxuryDemo";
import { ModernDemo } from "./demos/ModernDemo";
import { DemoStill } from "./demos/shared";

const demos: Record<ThemeId, ComponentType> = {
  "essential-studio": EssentialDemo,
  "modern-professional": ModernDemo,
  "luxury-signature": LuxuryDemo,
  "christmas-limited-edition": ChristmasDemo,
};

/** The live, interactive example of a theme. Place it inside <DemoFrame>. */
export function ThemeDemo({ id }: { id: ThemeId }) {
  const Demo = demos[id];
  return <Demo />;
}

const THUMB_WIDTH = 1120;

/**
 * A small, non-interactive picture of a theme, made by rendering the real
 * example at desktop width and scaling it down. No screenshots to keep in sync.
 */
export function ThemeThumb({ id }: { id: ThemeId }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const Demo = demos[id];

  useEffect(() => {
    const element = wrap.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / THUMB_WIDTH));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" data-demo-still className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
      <div
        inert
        className="@container pointer-events-none absolute left-0 top-0 origin-top-left select-none"
        style={{ width: THUMB_WIDTH, height: THUMB_WIDTH * 0.625, transform: `scale(${scale})` }}
      >
        {/* On hover the example glides upward, as if someone were scrolling it. */}
        <div className="transition-transform duration-1000 ease-in-out group-hover:-translate-y-[40%] group-hover:duration-[5500ms] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <DemoStill.Provider value={true}>
            <Demo />
          </DemoStill.Provider>
        </div>
      </div>
    </div>
  );
}
