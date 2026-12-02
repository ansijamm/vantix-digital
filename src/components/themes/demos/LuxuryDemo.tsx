"use client";

import { useState, type PointerEvent } from "react";
import { scrollInDemo } from "../DemoFrame";

/**
 * Luxury Signature — live example.
 * Ivory paper, large serif type, hairlines and slow, quiet motion. A plate
 * that drifts with the cursor and a project index that changes the plate.
 * Sample content for an interior design studio.
 */

const projects = [
  { name: "Harbour Residence", kind: "Coastal apartment", colors: ["#d8cdbb", "#a8967a", "#5f5444"] },
  { name: "Atelier No. 4", kind: "Private studio", colors: ["#cfd3cc", "#8f9a8c", "#4b5548"] },
  { name: "The Long Gallery", kind: "Townhouse", colors: ["#e2d2c6", "#b98f78", "#6d4a3c"] },
  { name: "Quiet House", kind: "Country retreat", colors: ["#d6d3cd", "#9b968c", "#55514a"] },
];

const services = [
  ["Interior architecture", "Layouts, joinery and lighting drawn as one considered whole."],
  ["Furniture and objects", "Pieces sourced or made for the room they will live in."],
  ["Art direction", "Guidance on art, textiles and the last five percent."],
];

export function LuxuryDemo() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(0);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const project = projects[active];

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setShift({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 14,
    });
  }

  return (
    <div className="min-h-full bg-[#f4efe7] font-serif text-[#1c1a17]">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-[#f4efe7]/95 px-5 py-5 @3xl:px-12">
        <span className="text-xl italic tracking-tight">Maison Verre</span>
        <nav aria-label="Example" className="hidden gap-10 font-sans text-[0.7rem] uppercase tracking-[0.28em] text-[#1c1a17]/60 @3xl:flex">
          {[
            ["Projects", "lx-projects"],
            ["Services", "lx-services"],
          ].map(([label, id]) => (
            <button key={id} type="button" onClick={() => scrollInDemo(id)} className="transition-colors hover:text-[#1c1a17]">
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => scrollInDemo("lx-enquire")}
          className="border-b border-[#1c1a17] pb-0.5 font-sans text-[0.7rem] uppercase tracking-[0.28em] transition-opacity hover:opacity-60"
        >
          Enquire
        </button>
      </header>

      <section className="px-5 pb-12 pt-10 @3xl:px-12 @3xl:pb-20 @3xl:pt-16" onPointerMove={onMove}>
        <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-[#8a6a43]">Interior design studio</p>
        <h2 className="mt-6 text-[clamp(2.8rem,13cqw,7.5rem)] leading-[0.94] tracking-[-0.03em]">
          Interiors,
          <br />
          <span className="italic">quietly</span> made.
        </h2>

        <div className="mt-10 grid gap-8 @3xl:grid-cols-12 @3xl:items-end">
          <p className="font-sans text-[0.95rem] leading-relaxed text-[#1c1a17]/65 @3xl:col-span-4">
            A small studio designing homes that feel settled from the first day. Considered materials, patient detail and
            nothing that shouts.
          </p>

          {/* Plate standing in for photography. It drifts with the cursor. */}
          <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden @3xl:col-span-7 @3xl:col-start-6">
            <div
              className="absolute -inset-4 transition-[background,transform] duration-700 ease-out"
              style={{
                transform: `translate3d(${shift.x}px, ${shift.y}px, 0)`,
                background: `linear-gradient(120deg, ${project.colors[0]} 0%, ${project.colors[0]} 46%, ${project.colors[1]} 46%, ${project.colors[1]} 78%, ${project.colors[2]} 78%)`,
              }}
            />
            <div
              className="absolute bottom-[12%] left-[10%] h-[52%] w-[26%] rounded-t-full border border-[#1c1a17]/25 transition-transform duration-700 ease-out"
              style={{ transform: `translate3d(${-shift.x * 1.6}px, ${-shift.y * 1.6}px, 0)` }}
            />
            <div className="absolute bottom-0 left-0 right-0 h-[12%] bg-[#1c1a17]/10" />
            <span className="absolute bottom-3 right-4 font-sans text-[0.6rem] uppercase tracking-[0.28em] text-[#1c1a17]/60">
              {project.name}
            </span>
          </div>
        </div>
      </section>

      <section id="lx-projects" className="border-t border-[#1c1a17]/15 px-5 py-12 @3xl:px-12 @3xl:py-16">
        <p className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-[#8a6a43]">Selected projects</p>
        <ul className="mt-6">
          {projects.map((item, index) => (
            <li key={item.name} className="border-b border-[#1c1a17]/15">
              <button
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className="group flex w-full items-baseline justify-between gap-6 py-5 text-left"
              >
                <span
                  className={`text-[clamp(1.6rem,6.5cqw,3rem)] leading-none tracking-[-0.02em] transition-[transform,opacity] duration-500 ${
                    active === index ? "translate-x-3 italic" : "opacity-55 group-hover:opacity-100"
                  }`}
                >
                  {item.name}
                </span>
                <span className="shrink-0 font-sans text-[0.65rem] uppercase tracking-[0.26em] text-[#1c1a17]/55">{item.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="lx-services" className="grid gap-8 px-5 py-12 @3xl:grid-cols-12 @3xl:px-12 @3xl:py-16">
        <h3 className="text-4xl italic tracking-[-0.02em] @3xl:col-span-4">What we do</h3>
        <ul className="@3xl:col-span-7 @3xl:col-start-6">
          {services.map(([title, text], index) => (
            <li key={title} className="border-t border-[#1c1a17]/15 last:border-b">
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-2xl tracking-[-0.01em]"
              >
                {title}
                <span aria-hidden="true" className={`font-sans text-lg transition-transform duration-500 ${open === index ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden font-sans text-[0.95rem] leading-relaxed text-[#1c1a17]/65">
                  <span className="block pb-6">{text}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="lx-enquire" className="bg-[#1c1a17] px-5 py-14 text-[#f4efe7] @3xl:px-12 @3xl:py-20">
        <p className="text-[clamp(1.8rem,7cqw,3.6rem)] leading-[1.05] tracking-[-0.02em]">
          Begin with a <span className="italic text-[#c9a877]">conversation.</span>
        </p>
        <p className="mt-5 font-sans text-[0.7rem] uppercase tracking-[0.3em] text-[#f4efe7]/55">
          Sample content. Your name, words, photographs and colors replace everything shown here.
        </p>
      </section>
    </div>
  );
}
