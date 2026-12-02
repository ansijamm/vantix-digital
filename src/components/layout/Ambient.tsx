"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useMediaQuery } from "@/lib/pointer";

/** A thin chrome line across the top of the window that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
      style={{ scaleX, backgroundImage: "linear-gradient(90deg, #5d6067 0%, #ffffff 50%, #b4b7bd 100%)" }}
    />
  );
}

const SIZE = 680;

/**
 * A very soft light that follows the cursor, as if the dark page were lit by a
 * small lamp. Mouse only. Off for touch screens and reduced motion.
 */
export function CursorLight() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const rawX = useMotionValue(-2000);
  const rawY = useMotionValue(-2000);
  const x = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.7 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      rawX.set(event.clientX - SIZE / 2);
      rawY.set(event.clientY - SIZE / 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full"
      style={{ x, y, width: SIZE, height: SIZE, background: "radial-gradient(circle, rgba(206, 211, 221, 0.075) 0%, rgba(206, 211, 221, 0) 62%)" }}
    />
  );
}

/**
 * After the opening curtain has played once, mark the page so that moving
 * between pages does not wait for it again.
 */
export function IntroDone() {
  useEffect(() => {
    const timer = window.setTimeout(() => document.documentElement.classList.add("no-intro"), 2400);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
