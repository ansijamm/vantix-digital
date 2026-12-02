"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { founders, studio, type Founder } from "@/content/studio";
import { trackPointer } from "@/lib/pointer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const isDevelopment = process.env.NODE_ENV !== "production";

/** A reminder of what is still missing. Rendered only while developing, never on the live site. */
function NeedsInput({ items }: { items: string[] }) {
  if (!isDevelopment || items.length === 0) return null;
  return (
    <div className="mt-6 rounded-lg border border-dashed border-[#e5c07b]/50 bg-[#e5c07b]/[0.05] px-4 py-3 text-sm text-[#e5c07b]">
      <p className="font-medium">Still welcome from you (hidden on the live site)</p>
      <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Portrait({ founder }: { founder: Founder }) {
  if (founder.photo) {
    return (
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/15">
        <Image src={founder.photo} alt={`Portrait of ${founder.name}`} fill sizes="80px" className="object-cover" />
      </div>
    );
  }
  // No photo supplied: a monogram, not a stock face.
  return (
    <div
      aria-hidden="true"
      className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_25%,#2b2b30,#0a0a0c_70%)]"
    >
      <span className="absolute inset-[-5px] rounded-full border border-white/[0.08] transition-[inset,border-color] duration-700 ease-expo group-hover:inset-[-9px] group-hover:border-white/25" />
      <span className="text-metal text-2xl font-light tracking-[0.04em]">{founder.initials}</span>
    </div>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons: Record<(typeof studio.howWeWork)[number]["icon"], ReactNode> = {
  clock: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="11" />
      <path d="M16 9.5V16l4.5 3" />
    </g>
  ),
  globe: (
    <g {...stroke}>
      <circle cx="16" cy="16" r="11" />
      <path d="M5 16h22M16 5c3.4 3 5 6.700 5 11s-1.600 8-5 11c-3.400-3-5-6.700-5-11s1.600-8 5-11Z" />
    </g>
  ),
  line: (
    <g {...stroke}>
      <path d="M6 8h20v13H15l-5 4v-4H6Z" />
      <path d="M11 13h10M11 16.500h6" />
    </g>
  ),
};

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section-pad relative bg-carbon">
      <div className="shell">
        <SectionHeader
          index="02"
          label="The studio"
          id="studio-title"
          title={
            <>
              Two co-founders. You work with us <em className="accent">directly.</em>
            </>
          }
        />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-9 md:col-start-4">
            <Reveal>
              <p className="max-w-3xl text-lg leading-relaxed text-platinum">{studio.story}</p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ash">{studio.vision}</p>
              <NeedsInput items={studio.needsInput} />
            </Reveal>

            <ul className="mt-12 grid gap-5 lg:grid-cols-2">
              {founders.map((founder, index) => (
                <li key={founder.id}>
                  <Reveal delay={index * 0.1} className="h-full">
                    <article
                      onPointerMove={trackPointer}
                      className="spot group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-charcoal/70 p-7 md:p-9"
                    >
                      <div className="flex items-center gap-5">
                        <Portrait founder={founder} />
                        <div>
                          <h3 className="text-2xl font-light tracking-[-0.02em] text-snow md:text-[1.7rem]">{founder.name}</h3>
                          <p className="eyebrow mt-2">{founder.role}</p>
                        </div>
                      </div>

                      <p className="mt-7 leading-relaxed text-platinum">{founder.bio}</p>

                      <h4 className="eyebrow mt-8">On your project</h4>
                      <ul className="mt-4 space-y-2.5">
                        {founder.onYourProject.map((item) => (
                          <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ash">
                            <svg className="mt-[0.4rem] shrink-0" width="13" height="10" viewBox="0 0 14 11" fill="none" aria-hidden="true">
                              <path d="m1 5.5 4 4L13 1.5" stroke="#c7c9ce" strokeWidth="1.5" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${founder.name}: areas of focus`}>
                        {founder.focus.map((item) => (
                          <li key={item} className="rounded-full border border-white/[0.12] px-3.5 py-1.5 text-[0.8125rem] text-platinum">
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-8">
                        <p className="border-t border-white/[0.08] pt-6 text-sm text-ash">{founder.talkTo}</p>
                      </div>
                      <NeedsInput items={founder.needsInput} />
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-16">How we work with you</h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-3">
              {studio.howWeWork.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 0.08}>
                    <div className="border-t border-white/[0.12] pt-6">
                      <svg width="32" height="32" viewBox="0 0 32 32" className="text-silver" aria-hidden="true">
                        {icons[item.icon]}
                      </svg>
                      <p className="mt-5 text-lg font-medium text-snow">{item.title}</p>
                      <p className="mt-2 leading-relaxed text-ash">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
