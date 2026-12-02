"use client";

import type { PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/content/projects";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ConceptArt } from "./ConceptArt";

const SPRING = { stiffness: 160, damping: 20, mass: 0.6 };

/**
 * A portfolio card. With a mouse it tilts toward the cursor, the artwork
 * drifts inside its frame, a soft light follows the pointer and a "View" tag
 * rides along with it. Touch and reduced-motion visitors get a calm card.
 */
export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();

  // Pointer position inside the card, 0..1 on each axis.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), SPRING);
  const artX = useSpring(useTransform(px, [0, 1], [10, -10]), SPRING);
  const artY = useSpring(useTransform(py, [0, 1], [8, -8]), SPRING);
  const lightX = useTransform(px, (value) => `${value * 100}%`);
  const lightY = useTransform(py, (value) => `${value * 100}%`);
  const light = useMotionTemplate`radial-gradient(460px circle at ${lightX} ${lightY}, rgba(255,255,255,0.16), transparent 62%)`;
  const glow = useSpring(hover, { stiffness: 200, damping: 26 });
  const tagScale = useTransform(glow, [0, 1], [0.6, 1]);

  function onPointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const frame = event.currentTarget.querySelector<HTMLElement>("[data-frame]");
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    py.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
    hover.set(1);
  }

  function onPointerLeave() {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  }

  return (
    <TransitionLink
      href={`/work/${project.slug}`}
      className="group block rounded-2xl"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div style={{ perspective: 1400 }}>
        <motion.div
          data-frame=""
          style={{ rotateX, rotateY }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal transition-[border-color] duration-500 group-hover:border-white/25"
        >
          <motion.div style={{ x: artX, y: artY, scale: 1.05 }}>
            <ConceptArt project={project} />
          </motion.div>

          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: light, opacity: glow }} />

          {project.concept && (
            <span className="eyebrow absolute left-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-[0.625rem] text-platinum backdrop-blur-sm">
              Concept
            </span>
          )}

          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 hidden md:block"
            style={{ left: lightX, top: lightY, opacity: glow, scale: tagScale }}
          >
            <span className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-snow px-4 py-2 text-xs font-medium text-ink shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              View
              <svg width="12" height="9" viewBox="0 0 14 10" fill="none">
                <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          </motion.span>
        </motion.div>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-6">
        <h3 className="text-2xl font-light tracking-[-0.02em] text-snow">
          <span className="link-line">{project.title}</span>
        </h3>
        <p className="text-right text-sm text-ash">{project.category}</p>
      </div>
      <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-ash">{project.summary}</p>
    </TransitionLink>
  );
}
