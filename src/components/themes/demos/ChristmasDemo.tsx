"use client";

import { useState } from "react";
import { scrollInDemo } from "../DemoFrame";

/**
 * Christmas Limited Edition — live example.
 * Deep evergreen, crimson and gold. A garland of warm lights, slow snowfall
 * and gifts tied with ribbon. Motion stops for visitors who prefer it still.
 * Sample content for a seasonal gift collection.
 */

const bulbs = ["#f2d28a", "#b3262b", "#f7f1e3", "#f2d28a", "#2f7d5a", "#f7f1e3", "#b3262b", "#f2d28a", "#f7f1e3", "#2f7d5a", "#f2d28a", "#b3262b", "#f7f1e3"];

const gifts = [
  { name: "The Hearth Set", text: "Three hand-poured candles in fir, clove and orange.", ribbon: "#b3262b" },
  { name: "The Winter Hamper", text: "Preserves, shortbread and spiced tea for the table.", ribbon: "#d9b56a" },
  { name: "The Keepsake", text: "A glass ornament, engraved with a name and a year.", ribbon: "#2f7d5a" },
];

// The garland hangs in two swags. This returns the point at position t (0 to 1) along it.
const GARLAND = "M0 10 Q 325 110 650 14 Q 975 110 1300 10";
function garland(t: number): { x: number; y: number } {
  const [p0, p1, p2] = t < 0.5 ? [[0, 10], [325, 110], [650, 14]] : [[650, 14], [975, 110], [1300, 10]];
  const u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
  const mix = (index: number) => (1 - u) * (1 - u) * p0[index] + 2 * (1 - u) * u * p1[index] + u * u * p2[index];
  return { x: mix(0), y: mix(1) };
}

// Evenly scattered snowflakes. Positions are fixed so the scene is the same on every visit.
const flakes = Array.from({ length: 22 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  size: 2 + (index % 3),
  duration: 9 + (index % 6) * 1.7,
  delay: -((index * 1.3) % 12),
}));

export function ChristmasDemo() {
  const [bag, setBag] = useState<string[]>([]);
  const toggle = (name: string) => setBag((items) => (items.includes(name) ? items.filter((item) => item !== name) : [...items, name]));

  return (
    <div className="relative min-h-full overflow-hidden bg-[#0b2a22] font-serif text-[#f7f1e3]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_0%,rgba(242,210,138,0.22),transparent_70%)]" />

      {/* Snowfall */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {flakes.map((flake, index) => (
          <span
            key={index}
            className="demo-snow absolute -top-3 rounded-full bg-white/70"
            style={{
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>

      <header className="sticky top-0 z-10 flex items-center justify-between bg-[#0b2a22]/90 px-5 py-4 @3xl:px-10">
        <span className="text-xl italic">The Winter Atelier</span>
        <nav aria-label="Example" className="hidden gap-8 font-sans text-[0.7rem] uppercase tracking-[0.26em] text-[#f7f1e3]/65 @3xl:flex">
          <button type="button" onClick={() => scrollInDemo("xm-gifts")} className="hover:text-[#f2d28a]">
            Gifts
          </button>
          <button type="button" onClick={() => scrollInDemo("xm-delivery")} className="hover:text-[#f2d28a]">
            Delivery
          </button>
        </nav>
        <span className="rounded-full border border-[#d9b56a]/50 px-4 py-1.5 font-sans text-xs text-[#f2d28a]" aria-live="polite">
          Bag · {bag.length}
        </span>
      </header>

      {/* Garland of lights */}
      <svg aria-hidden="true" viewBox="0 0 1300 96" className="relative block w-full">
        <path d={GARLAND} fill="none" stroke="#d9b56a" strokeOpacity="0.45" strokeWidth="1.5" />
        {bulbs.map((color, index) => {
          const point = garland((index + 0.5) / bulbs.length);
          return (
            <g key={index} className="demo-twinkle" style={{ animationDelay: `${(index % 5) * 0.55}s` }}>
              <circle cx={point.x} cy={point.y + 10} r="16" fill={color} opacity="0.18" />
              <circle cx={point.x} cy={point.y + 10} r="6.5" fill={color} />
            </g>
          );
        })}
      </svg>

      <section className="relative px-5 pb-12 pt-4 text-center @3xl:px-10 @3xl:pb-20">
        <p className="font-sans text-[0.7rem] uppercase tracking-[0.34em] text-[#f2d28a]">Limited seasonal collection</p>
        <h2 className="mt-5 text-[clamp(2.6rem,12cqw,6.5rem)] leading-[0.98] tracking-[-0.02em]">
          The <span className="italic text-[#f2d28a]">Winter</span>
          <br />
          Collection
        </h2>
        <p className="mx-auto mt-6 max-w-md font-sans text-[0.95rem] leading-relaxed text-[#f7f1e3]/70">
          Small-batch gifts, wrapped by hand and ready to give. Available for the season only.
        </p>
        <button
          type="button"
          onClick={() => scrollInDemo("xm-gifts")}
          className="mt-8 rounded-full bg-[#b3262b] px-8 py-3.5 font-sans text-sm font-medium text-[#f7f1e3] shadow-[0_14px_40px_-12px_rgba(179,38,43,0.8)] transition-transform hover:-translate-y-0.5"
        >
          Choose a gift
        </button>
      </section>

      <section id="xm-gifts" className="relative grid gap-5 px-5 pb-12 @3xl:grid-cols-3 @3xl:px-10 @3xl:pb-16">
        {gifts.map((gift) => {
          const added = bag.includes(gift.name);
          return (
            <article
              key={gift.name}
              className="group relative overflow-hidden rounded-2xl border border-[#d9b56a]/25 bg-[#0f3329] p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-[#d9b56a]/60"
            >
              {/* Gift box with ribbon */}
              <div aria-hidden="true" className="relative mx-auto mb-6 h-32 w-32">
                <div className="absolute inset-x-0 bottom-0 top-6 rounded-lg bg-[#123c30] shadow-[inset_0_0_0_1px_rgba(217,181,106,0.3)]" />
                <div className="absolute inset-x-[-6px] top-3 h-7 rounded-md bg-[#17483a] shadow-[inset_0_0_0_1px_rgba(217,181,106,0.3)]" />
                <div className="absolute inset-y-3 left-1/2 w-4 -translate-x-1/2 transition-[width] duration-500 group-hover:w-5" style={{ background: gift.ribbon }} />
                <div className="demo-sway absolute left-1/2 top-0 h-5 w-10 -translate-x-1/2 rounded-full border-4" style={{ borderColor: gift.ribbon }} />
              </div>
              <h3 className="text-2xl italic">{gift.name}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#f7f1e3]/65">{gift.text}</p>
              <button
                type="button"
                aria-pressed={added}
                onClick={() => toggle(gift.name)}
                className={`mt-5 rounded-full border px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] transition-colors ${
                  added ? "border-[#f2d28a] bg-[#f2d28a] text-[#0b2a22]" : "border-[#d9b56a]/50 text-[#f2d28a] hover:border-[#f2d28a]"
                }`}
              >
                {added ? "In your bag" : "Add to bag"}
              </button>
            </article>
          );
        })}
      </section>

      <section id="xm-delivery" className="relative border-y border-[#d9b56a]/25 bg-[#081f19] px-5 py-10 text-center @3xl:px-10">
        <p className="text-2xl italic text-[#f2d28a] @3xl:text-3xl">Order by your chosen date for delivery before Christmas.</p>
        <p className="mt-3 font-sans text-sm text-[#f7f1e3]/60">Gift wrapping and a handwritten card are included.</p>
      </section>

      <footer className="relative px-5 py-6 text-center font-sans text-xs text-[#f7f1e3]/45 @3xl:px-10">
        Sample content. Your name, words, photographs and products replace everything shown here.
      </footer>
    </div>
  );
}
