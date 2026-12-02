"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the reveal starts. */
  delay?: number;
  /** Distance travelled, in pixels. */
  y?: number;
};

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 26 }: Props) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Headline reveal: the text rises into view from behind an invisible edge,
 * the way a film title is unmasked. Used for section headings.
 */
export function RevealMask({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <div ref={frame} className={`overflow-hidden pb-[0.14em] ${className}`}>
      <motion.div
        data-reveal=""
        initial={{ y: "108%", opacity: 0.4 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "108%", opacity: 0.4 }}
        transition={{ duration: 1.15, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
