"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { prefersReducedMotion, scrollToTarget } from "@/lib/scroll";

/**
 * Page transitions.
 *
 * `navigate(href)` slides a curtain over the screen, changes the page behind
 * it, then lifts the curtain. Links to a section of the current page scroll
 * there instead. With reduced motion the page simply changes.
 */

type Stage = "idle" | "cover" | "pushed" | "reveal";
type Phase = "idle" | "cover" | "reveal";

const TransitionContext = createContext<{ navigate: (href: string) => void }>({ navigate: () => {} });

export const usePageTransition = () => useContext(TransitionContext);

const EASE = [0.76, 0, 0.24, 1] as const;

const variants = {
  idle: { y: "100%", transition: { duration: 0 } },
  cover: { y: "0%", transition: { duration: 0.6, ease: EASE } },
  reveal: { y: "-100%", transition: { duration: 0.7, ease: EASE, delay: 0.12 } },
};

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<{ stage: Stage; from: string }>({ stage: "idle", from: "" });
  const pending = useRef<string | null>(null);
  const failsafe = useRef<number | null>(null);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);

      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }

      // Same page: scroll to the section (or back to the top).
      if (url.pathname === window.location.pathname) {
        if (url.hash) {
          scrollToTarget(url.hash);
          window.history.pushState(null, "", url.hash);
        } else {
          scrollToTarget(0);
        }
        return;
      }

      const target = url.pathname + url.search + url.hash;
      if (prefersReducedMotion()) {
        router.push(target);
        return;
      }
      if (pending.current) return;
      pending.current = target;
      setState({ stage: "cover", from: window.location.pathname });
    },
    [router],
  );

  // The curtain lifts as soon as the new page has replaced the old one.
  const phase: Phase =
    state.stage === "idle"
      ? "idle"
      : state.stage === "reveal" || (state.stage === "pushed" && pathname !== state.from)
        ? "reveal"
        : "cover";

  const onAnimationComplete = (definition: unknown) => {
    if (definition === "cover" && state.stage === "cover" && pending.current) {
      router.push(pending.current);
      setState((current) => ({ ...current, stage: "pushed" }));
      // Never leave the curtain down if a page takes too long to arrive.
      failsafe.current = window.setTimeout(() => {
        setState((current) => (current.stage === "pushed" ? { ...current, stage: "reveal" } : current));
      }, 6000);
    } else if (definition === "reveal" && state.stage !== "idle") {
      pending.current = null;
      if (failsafe.current) window.clearTimeout(failsafe.current);
      setState({ stage: "idle", from: "" });
    }
  };

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal"
        style={{ pointerEvents: phase === "idle" ? "none" : "auto" }}
        initial={false}
        animate={phase}
        variants={variants}
        onAnimationComplete={onAnimationComplete}
      >
        <img
          src="/brand/vantlix-digital-logo-stacked-silver.svg"
          alt=""
          width={176}
          height={130}
          className="h-auto w-36 md:w-44"
        />
      </motion.div>
    </TransitionContext.Provider>
  );
}
