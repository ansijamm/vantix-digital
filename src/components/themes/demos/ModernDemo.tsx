"use client";

import { useState } from "react";
import { scrollInDemo } from "../DemoFrame";

/**
 * Modern Professional — live example.
 * Dark navy, one electric accent, sharp edges, oversized bold type and a
 * program list that drives a preview panel.
 * Sample content for a training studio.
 */

const programs = [
  { name: "Strength", level: "All levels", text: "Barbell fundamentals and progressive loading, coached in small groups.", bars: [40, 62, 78, 95] },
  { name: "Conditioning", level: "Intermediate", text: "Intervals built around your heart-rate zones, never the same twice.", bars: [70, 45, 88, 60] },
  { name: "Mobility", level: "All levels", text: "Slow, deliberate sessions that undo a week at a desk.", bars: [30, 48, 55, 66] },
  { name: "One to one", level: "By appointment", text: "A plan written for you, reviewed with your coach every four weeks.", bars: [55, 72, 84, 98] },
];

const plans = { Monthly: ["Flexible", "Cancel any time", "All group classes"], Annual: ["Best value", "Two months free", "All group classes plus one review"] } as const;
type Billing = keyof typeof plans;

export function ModernDemo() {
  const [active, setActive] = useState(0);
  const [billing, setBilling] = useState<Billing>("Monthly");
  const program = programs[active];

  return (
    <div className="min-h-full bg-[#0a0f1e] font-sans text-white">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0a0f1e]/95 px-5 py-4 @3xl:px-10">
        <span className="text-base font-bold uppercase tracking-[0.14em]">
          Northpeak<span className="text-[#c8f53c]">.</span>
        </span>
        <nav aria-label="Example" className="hidden gap-8 font-mono text-xs uppercase tracking-[0.18em] text-white/60 @3xl:flex">
          {[
            ["01 Programs", "mo-programs"],
            ["02 Membership", "mo-plans"],
          ].map(([label, id]) => (
            <button key={id} type="button" onClick={() => scrollInDemo(id)} className="hover:text-[#c8f53c]">
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => scrollInDemo("mo-plans")}
          className="bg-[#c8f53c] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0a0f1e] transition-transform hover:-translate-y-0.5"
        >
          Join
        </button>
      </header>

      <section className="relative overflow-hidden px-5 pb-10 pt-12 @3xl:px-10 @3xl:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "64px 64px" }}
        />
        <p className="relative font-mono text-xs uppercase tracking-[0.22em] text-[#c8f53c]">Training studio / Est. your year</p>
        <h2 className="relative mt-4 text-[clamp(2.6rem,14cqw,7rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
          Stronger
          <br />
          every <span className="text-transparent [-webkit-text-stroke:1.5px_#c8f53c]">session.</span>
        </h2>
        <div className="relative mt-8 grid gap-6 @3xl:grid-cols-[1fr_auto] @3xl:items-end">
          <p className="max-w-md text-white/65">
            Coached strength and conditioning for people with full calendars. Small groups, clear plans, measurable progress.
          </p>
          <button
            type="button"
            onClick={() => scrollInDemo("mo-programs")}
            className="group inline-flex items-center gap-3 self-start border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:border-[#c8f53c] hover:text-[#c8f53c]"
          >
            Explore programs
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </section>

      <div aria-hidden="true" className="flex overflow-hidden border-y border-white/10 bg-[#c8f53c] py-2.5 text-[#0a0f1e]">
        <div className="marquee__track !gap-8 !pr-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] [animation-duration:26s]">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index}>Strength / Conditioning / Mobility / Coaching</span>
          ))}
        </div>
      </div>

      <section id="mo-programs" className="grid gap-8 px-5 py-12 @3xl:grid-cols-2 @3xl:px-10 @3xl:py-16">
        <ul>
          {programs.map((item, index) => (
            <li key={item.name} className="border-b border-white/10">
              <button
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className={`flex w-full items-baseline justify-between gap-4 py-5 text-left transition-colors ${
                  active === index ? "text-[#c8f53c]" : "text-white/55 hover:text-white"
                }`}
              >
                <span className="text-[clamp(1.5rem,6cqw,2.4rem)] font-bold uppercase tracking-[-0.02em]">{item.name}</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em]">0{index + 1}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="border border-white/10 bg-white/[0.03] p-6 @3xl:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8f53c]">{program.level}</p>
          <p className="mt-3 text-2xl font-bold uppercase tracking-[-0.01em]">{program.name}</p>
          <p className="mt-3 text-white/65">{program.text}</p>
          <div aria-hidden="true" className="mt-8 flex h-32 items-end gap-3">
            {program.bars.map((height, index) => (
              <div key={index} className="flex-1 bg-white/10">
                <div className="w-full bg-[#c8f53c] transition-[height] duration-700 ease-expo" style={{ height: `${(height / 100) * 128}px` }} />
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/40">Illustrative four-week progression</p>
        </div>
      </section>

      <section id="mo-plans" className="border-t border-white/10 px-5 py-12 @3xl:px-10 @3xl:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-3xl font-extrabold uppercase tracking-[-0.03em]">Membership</h3>
          <div role="group" aria-label="Billing" className="flex border border-white/15 p-1 font-mono text-xs uppercase tracking-[0.14em]">
            {(Object.keys(plans) as Billing[]).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={billing === name}
                onClick={() => setBilling(name)}
                className={`px-4 py-2 transition-colors ${billing === name ? "bg-[#c8f53c] text-[#0a0f1e]" : "text-white/60 hover:text-white"}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-8 grid gap-px bg-white/10 @3xl:grid-cols-3">
          {plans[billing].map((line, index) => (
            <li key={line} className="bg-[#0a0f1e] p-6">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/40">0{index + 1}</p>
              <p className="mt-3 text-lg font-semibold">{line}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/40 @3xl:px-10">
        Sample content. Your name, words, photos and colors replace everything shown here.
      </footer>
    </div>
  );
}
