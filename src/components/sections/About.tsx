"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeader";

export function About() {
  const root = useRef<HTMLElement>(null);

  // The statement lights up word by word as it is scrolled through.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-statement]", start: "top 82%", end: "bottom 52%", scrub: true },
          },
        );
      },
      root,
    );
    return () => media.revert();
  }, []);

  const words = about.statement.split(" ");

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="section-pad relative">
      <div className="shell">
        <div className="grid gap-7 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-3">
            <SectionLabel index="01" label="About" className="md:pt-3" />
          </Reveal>

          <div className="md:col-span-9">
            <h2 id="about-title" className="sr-only">
              About Vantlix Digital
            </h2>
            <p
              data-statement
              className="max-w-5xl text-[clamp(1.55rem,3.3vw,2.9rem)] font-light leading-[1.2] tracking-[-0.025em] text-snow"
            >
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span data-word>{word}</span>{" "}
                </Fragment>
              ))}
            </p>

            <div className="mt-16 grid gap-10 sm:grid-cols-3 md:mt-24">
              {about.principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.08}>
                  <div className="border-t border-white/[0.12] pt-6">
                    <h3 className="text-lg font-medium text-snow">{principle.title}</h3>
                    <p className="mt-3 leading-relaxed text-ash">{principle.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
