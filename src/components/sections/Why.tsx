"use client";

import type { ReactNode } from "react";
import { whyIntro } from "@/content/home";
import { values, type ValueIcon } from "@/content/values";
import { trackPointer } from "@/lib/pointer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

const icons: Record<ValueIcon, ReactNode> = {
  quality: (
    <g {...stroke}>
      <path d="M20 5 34 16 20 36 6 16Z" />
      <path d="M6 16h28M14 16l6-11 6 11M14 16l6 20 6-20" />
    </g>
  ),
  performance: (
    <g {...stroke}>
      <path d="M5 28a15 15 0 0 1 30 0" />
      <path d="M20 28 28.5 16" />
      <circle cx="20" cy="28" r="2.2" />
      <path d="M8.5 20.5l2 1.2M20 13v2.4M31.5 20.5l-2 1.2" />
    </g>
  ),
  communication: (
    <g {...stroke}>
      <path d="M6 8h22v15H17l-6 5v-5H6Z" />
      <path d="M31 14h3v13h-3v4l-5-4h-7" />
      <path d="M12 15.5h10M12 19h6" />
    </g>
  ),
  detail: (
    <g {...stroke}>
      <circle cx="17.5" cy="17.5" r="11" />
      <path d="M25.5 25.5 35 35" />
      <path d="M17.5 11.5v12M11.5 17.5h12" />
    </g>
  ),
};

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="section-pad relative bg-carbon">
      <div className="shell">
        <SectionHeader
          index="07"
          label="Why Vantlix Digital"
          id="why-title"
          title={
            <>
              Held to a <em className="accent">higher standard.</em>
            </>
          }
          intro={whyIntro}
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {values.map((value, index) => (
            <li key={value.title}>
              <Reveal delay={index * 0.07} className="h-full">
                <article
                  onPointerMove={trackPointer}
                  className="spot flex h-full flex-col rounded-2xl border border-white/[0.08] bg-charcoal/60 p-7 md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <svg width="40" height="40" viewBox="0 0 40 40" className="text-silver" aria-hidden="true">
                      {icons[value.icon]}
                    </svg>
                    <span className="font-mono text-xs text-smoke">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-12 text-[1.4rem] font-light leading-tight tracking-[-0.02em] text-snow">{value.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ash">{value.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
