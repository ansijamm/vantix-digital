"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";
import { scrollState } from "@/lib/scroll";
import { ButtonLink } from "@/components/ui/Button";
import { TransitionLink } from "./TransitionLink";
import { usePageTransition } from "./TransitionProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const { navigate } = usePageTransition();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const afterClose = useRef<string | null>(null);

  // Solid background once the page has moved; hide on the way down, show on the way up.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y > 520 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 520) setHidden(false);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Follow which section of the home page is in the middle of the screen.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  // Mobile menu: lock the page, trap focus, close on Escape or when the screen gets wide.
  useEffect(() => {
    if (!open) {
      // The menu has just closed and the page can scroll again: follow the chosen link.
      if (afterClose.current) {
        const href = afterClose.current;
        afterClose.current = null;
        navigate(href);
      }
      return;
    }

    const lenis = scrollState.lenis;
    lenis?.stop();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const focusables = () =>
      [toggleRef.current, ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter(
        (element): element is HTMLElement => Boolean(element),
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
      root.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [open, navigate]);

  function onMenuLink(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    afterClose.current = href;
    setOpen(false);
  }

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-expo ${
          hidden && !open ? "-translate-y-full" : ""
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color] duration-500 ${
            solid ? "border-white/[0.07] bg-ink/80 backdrop-blur-md" : "border-transparent bg-transparent"
          }`}
        />
        <div className="shell flex h-(--header-h) items-center justify-between gap-6">
          <TransitionLink href="/" aria-label="Vantix Digital, home" className="flex shrink-0 items-center">
            {/* The full name at every screen size. It is scaled down on phones, never shortened. */}
            <img
              src="/brand/vantix-digital-logo-horizontal-silver.svg"
              alt=""
              width={261}
              height={26}
              className="h-[19px] w-auto min-[400px]:h-[22px] sm:h-[26px]"
            />
          </TransitionLink>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-9">
              {site.nav.map((item) => {
                // A link is "current" while its section is on screen, or while one of its pages is open.
                const current = item.href.startsWith("/#") ? pathname === "/" && item.href === `/#${section}` : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      aria-current={current ? "true" : undefined}
                      className={`link-line text-[0.8125rem] tracking-wide transition-colors hover:text-snow ${
                        current ? "!bg-[length:100%_1px] text-snow" : "text-ash"
                      }`}
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink href={site.ask.href} size="sm" variant="ghost" arrow={false} className="hidden lg:inline-flex">
              {site.ask.label}
            </ButtonLink>
            <ButtonLink href={site.cta.href} size="sm" className="hidden lg:inline-flex">
              {site.cta.label}
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/40 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-px w-5 bg-snow transition-transform duration-500 ease-expo ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-5 bg-snow transition-transform duration-500 ease-expo ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="hero-light" aria-hidden="true" />
            <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center pb-8 pt-28">
              <ul className="space-y-1">
                {site.nav.map((item, index) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "105%" }}
                      transition={{ duration: 0.7, delay: 0.05 + index * 0.05, ease: EASE }}
                    >
                      <a
                        href={item.href}
                        onClick={(event) => onMenuLink(event, item.href)}
                        className="flex items-baseline gap-4 py-2 text-[2.25rem] font-light leading-tight tracking-[-0.03em] text-snow"
                      >
                        <span className="eyebrow w-6 text-smoke">{String(index + 1).padStart(2, "0")}</span>
                        {item.label}
                      </a>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-9 flex flex-col gap-3 min-[420px]:flex-row"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              >
                <a href={site.cta.href} onClick={(event) => onMenuLink(event, site.cta.href)} className="btn btn--primary px-7 py-3.5 text-[0.9375rem]">
                  {site.cta.label}
                </a>
                <a href={site.ask.href} onClick={(event) => onMenuLink(event, site.ask.href)} className="btn btn--ghost px-7 py-3.5 text-[0.9375rem]">
                  {site.ask.label}
                </a>
              </motion.div>
            </nav>
            <motion.div
              className="shell border-t border-white/[0.08] py-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="eyebrow">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 block break-all text-lg text-platinum">
                {site.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
