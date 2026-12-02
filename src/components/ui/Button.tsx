"use client";

import type { ButtonHTMLAttributes, PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { TransitionLink } from "@/components/layout/TransitionLink";

type Variant = "primary" | "ghost";
type Size = "md" | "sm";

const sizes: Record<Size, string> = {
  md: "px-7 py-3.5 text-[0.9375rem]",
  sm: "px-5 py-2.5 text-[0.8125rem]",
};

const classes = (variant: Variant, size: Size, extra = "") => `btn btn--${variant} ${sizes[size]} ${extra}`.trim();

function Arrow() {
  return (
    <svg className="btn__arrow relative" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const SPRING = { stiffness: 240, damping: 18, mass: 0.4 };

/**
 * Magnetic label: with a mouse, the text and arrow lean a few pixels toward
 * the cursor and spring back when it leaves. Touch and reduced motion get a
 * still button.
 */
function useMagnet() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  return {
    style: { x, y },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (reduceMotion || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
      rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 7);
    },
    onPointerLeave() {
      rawX.set(0);
      rawY.set(0);
    },
  };
}

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

/** A link styled as a button. Uses the page transition for internal addresses. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: Common & { href: string; "aria-label"?: string }) {
  const magnet = useMagnet();
  return (
    <TransitionLink
      href={href}
      className={classes(variant, size, className)}
      onPointerMove={magnet.onPointerMove}
      onPointerLeave={magnet.onPointerLeave}
      {...rest}
    >
      <motion.span className="relative inline-flex items-center gap-3" style={magnet.style}>
        {children}
        {arrow && <Arrow />}
      </motion.span>
    </TransitionLink>
  );
}

/** A real <button>, for forms and actions. */
export function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  const magnet = useMagnet();
  return (
    <button className={classes(variant, size, className)} onPointerMove={magnet.onPointerMove} onPointerLeave={magnet.onPointerLeave} {...rest}>
      <motion.span className="relative inline-flex items-center gap-3" style={magnet.style}>
        {children}
        {arrow && <Arrow />}
      </motion.span>
    </button>
  );
}
