"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { CursorLight, IntroDone, ScrollProgress } from "./Ambient";
import { SmoothScroll } from "./SmoothScroll";
import { TransitionProvider } from "./TransitionProvider";

/** Client-side providers shared by every page. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <IntroDone />
      <ScrollProgress />
      <CursorLight />
      <TransitionProvider>{children}</TransitionProvider>
    </MotionConfig>
  );
}
