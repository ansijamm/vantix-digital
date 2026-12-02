"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { servicesIntro } from "@/content/home";
import { services } from "@/content/services";
import { trackPointer } from "@/lib/pointer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Services() {
  const [open, setOpen] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-title" className="section-pad relative">
      <div className="shell">
        <SectionHeader
          index="03"
          label="Services"
          id="services-title"
          title={
            <>
              Everything a website needs, <em className="accent">done properly.</em>
            </>
          }
          intro={servicesIntro}
        />

        <Reveal className="mt-14 md:mt-20">
          <ul className="border-t border-white/10">
            {services.map((service, index) => {
              const isOpen = open === index;
              const number = String(index + 1).padStart(2, "0");
              return (
                <li key={service.id} className="border-b border-white/10">
                  <h3>
                    <button
                      type="button"
                      id={`service-trigger-${service.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${service.id}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      onPointerMove={trackPointer}
                      className="spot group grid w-full cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2 py-6 text-left md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-8 md:px-5 md:py-8"
                    >
                      <span className="font-mono text-xs text-smoke">{number}</span>
                      <span
                        className={`text-[clamp(1.45rem,2.8vw,2.35rem)] font-light leading-tight tracking-[-0.025em] transition-[color,translate] duration-500 ease-expo group-hover:translate-x-1.5 ${
                          isOpen ? "text-snow" : "text-platinum group-hover:text-snow"
                        }`}
                      >
                        {service.title}
                      </span>
                      <span className="hidden text-[0.9375rem] leading-relaxed text-ash md:block">{service.summary}</span>
                      <span
                        aria-hidden="true"
                        className={`relative block h-10 w-10 shrink-0 rounded-full border transition-[rotate,background-color,border-color,color] duration-500 ease-expo ${
                          isOpen
                            ? "rotate-45 border-transparent bg-snow text-ink"
                            : "border-white/15 text-snow group-hover:border-white/45"
                        }`}
                      >
                        <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                        <span className="absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-current" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`service-panel-${service.id}`}
                        role="region"
                        aria-labelledby={`service-trigger-${service.id}`}
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="grid gap-8 px-2 pb-10 pt-1 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-8 md:px-5 md:pb-12">
                          <div className="md:col-start-2">
                            <p className="text-[0.9375rem] leading-relaxed text-ash md:hidden">{service.summary}</p>
                            <p className="mt-4 max-w-md leading-relaxed text-platinum md:mt-0">{service.detail}</p>
                          </div>
                          <div className="md:col-start-3">
                            <p className="eyebrow">Includes</p>
                            <ul className="mt-4 space-y-2.5">
                              {service.deliverables.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-[0.9375rem] text-platinum">
                                  <svg className="mt-[0.45rem] shrink-0" width="7" height="7" viewBox="0 0 9 9" aria-hidden="true">
                                    <path d="M4.5 0 9 4.5 4.5 9 0 4.5Z" fill="#9c9ea5" />
                                  </svg>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
