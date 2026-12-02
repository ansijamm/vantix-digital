"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processIntro } from "@/content/home";
import { processSteps } from "@/content/process";
import { Reveal, RevealMask } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeader";

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Scroll-driven process. The heading stays in view on the left while the five
 * stages pass on the right; a line fills along the rail and the large numeral
 * follows the stage that is in the middle of the screen.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-step]") ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list.current, start: "top 52%", end: "bottom 52%", scrub: true },
          },
        );
      },
      root,
    );
    return () => media.revert();
  }, []);

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="section-pad relative">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionLabel index="06" label="Process" />
            </Reveal>
            <RevealMask className="mt-7">
              <h2 id="process-title" className="h-section">
                From first call to <em className="accent">launch day.</em>
              </h2>
            </RevealMask>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">{processIntro}</p>
            </Reveal>

            <div aria-hidden="true" className="mt-14 hidden items-end gap-5 lg:flex">
              <span className="relative block h-[1em] overflow-hidden text-[clamp(6rem,10vw,9.5rem)] font-light leading-none tracking-[-0.05em] tabular-nums">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    className="text-metal block"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {pad(active + 1)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="eyebrow pb-4">/ {pad(processSteps.length)}</span>
            </div>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-6 lg:col-start-7">
          <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-white/10" />
          <span aria-hidden="true" data-progress className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-snow" />

          {processSteps.map((step, index) => {
            const reached = index <= active;
            return (
              <li key={step.title} data-step={index} className="relative py-9 pl-11 first:pt-0 last:pb-0 md:py-12 md:pl-14">
                <p className="relative font-mono text-xs text-smoke">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-11 top-[2px] h-[11px] w-[11px] rounded-full border transition-colors duration-500 md:-left-14 ${
                      reached ? "border-snow bg-snow" : "border-white/30 bg-ink"
                    }`}
                  />
                  {pad(index + 1)}
                </p>
                <h3
                  className={`mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-tight tracking-[-0.025em] transition-colors duration-500 ${
                    reached ? "text-snow" : "text-ash"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-4 max-w-lg leading-relaxed text-ash">{step.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {step.outcomes.map((outcome) => (
                    <li key={outcome} className="rounded-full border border-white/[0.12] px-3.5 py-1.5 text-[0.8125rem] text-platinum">
                      {outcome}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
