"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero } from "@/content/home";
import { heroState } from "@/lib/scroll";
import { ButtonLink } from "@/components/ui/Button";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { HeroEmblem } from "@/components/three/HeroEmblem";

/** Position in the intro sequence. Each step starts 95 ms after the one before. */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // Scroll-driven exit: the copy lifts away, the emblem sinks and turns, the wordmark rises.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              onUpdate: (self) => {
                heroState.scroll = self.progress;
              },
            },
          })
          .to("[data-hero-copy]", { yPercent: -16, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-emblem]", { yPercent: 14, ease: "none" }, 0)
          .to("[data-hero-wordmark]", { yPercent: -70, ease: "none" }, 0);

        return () => {
          heroState.scroll = 0;
        };
      },
      root,
    );
    return () => media.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-(--header-h)"
    >
      <div className="hero-light" aria-hidden="true" />

      <div className="shell relative flex flex-1 flex-col justify-center">
        <div
          data-hero-emblem
          aria-hidden="true"
          className="pointer-events-none mx-auto h-[26svh] min-h-[180px] w-full max-w-[360px] md:h-[30svh] lg:absolute lg:right-0 lg:top-1/2 lg:h-[min(62svh,600px)] lg:w-[42%] lg:max-w-none lg:-translate-y-[52%]"
        >
          <div className="intro-emblem h-full w-full">
            <HeroEmblem />
          </div>
        </div>

        <div data-hero-copy className="relative z-10 max-w-[52rem] pb-8 pt-4 lg:py-14">
          <p className="eyebrow intro-fade" style={order(0)}>
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.2rem,4.8vw,4.5rem)] font-light leading-[1.04] tracking-[-0.035em] text-snow"
          >
            {hero.titleLines.map((line, index) => (
              <span key={line.text} className="intro-line">
                <span style={order(index + 1)}>
                  {line.text}
                  {line.accent && <em className="accent">{line.accent}</em>}
                </span>
              </span>
            ))}
          </h1>

          <p className="intro-fade mt-7 max-w-xl text-lg leading-relaxed text-ash" style={order(4)}>
            {hero.lead}
          </p>

          <div className="intro-fade mt-10 flex flex-wrap items-center gap-4" style={order(5)}>
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="ghost" arrow={false}>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <p className="intro-fade mt-6 text-sm" style={order(6)}>
            <TransitionLink href={hero.tertiaryCta.href} className="link-line inline-flex items-center gap-2 text-ash hover:text-snow">
              {hero.tertiaryCta.label}
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </TransitionLink>
          </p>
        </div>

        <TransitionLink
          href="/#about"
          className="scroll-cue eyebrow intro-fade absolute bottom-2 right-[clamp(1.25rem,4vw,3.5rem)] hidden text-center lg:block"
          style={order(9)}
        >
          Scroll
        </TransitionLink>
      </div>

      <div className="shell relative pb-6 md:pb-10" aria-hidden="true">
        <div data-hero-wordmark>
          <div className="wordmark wordmark--intro" />
        </div>
      </div>
    </section>
  );
}
