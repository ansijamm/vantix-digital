"use client";

import { useState } from "react";
import { scrollInDemo } from "../DemoFrame";

/**
 * Essential Studio — live example.
 * Light, warm and friendly: rounded shapes, generous text, one accent color.
 * Sample content for a neighborhood bakery.
 */

const menu = {
  Bread: [
    ["Country sourdough", "Slow-fermented, crisp crust"],
    ["Seeded rye", "Dense, nutty, keeps for days"],
    ["Olive focaccia", "Baked in trays every morning"],
  ],
  Pastry: [
    ["Butter croissant", "Folded by hand, thirty-two layers"],
    ["Cinnamon knot", "Soft, sticky, best warm"],
    ["Almond tart", "Seasonal fruit on top"],
  ],
  Coffee: [
    ["House filter", "A new single origin each month"],
    ["Flat white", "Double shot, silky milk"],
    ["Cold brew", "Steeped for eighteen hours"],
  ],
} as const;

type Tab = keyof typeof menu;

export function EssentialDemo() {
  const [tab, setTab] = useState<Tab>("Bread");

  return (
    <div className="min-h-full bg-[#faf6ef] font-sans text-[#2b2420]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#2b2420]/10 bg-[#faf6ef]/95 px-5 py-4 @3xl:px-10">
        <span className="text-lg font-semibold tracking-tight">Maple Street Bakery</span>
        <nav aria-label="Example" className="hidden gap-7 text-sm @3xl:flex">
          {[
            ["Menu", "es-menu"],
            ["Visit", "es-visit"],
          ].map(([label, id]) => (
            <button key={id} type="button" onClick={() => scrollInDemo(id)} className="hover:text-[#c4552d]">
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => scrollInDemo("es-visit")}
          className="rounded-full bg-[#c4552d] px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Order ahead
        </button>
      </header>

      <section className="grid items-center gap-8 px-5 py-12 @3xl:grid-cols-2 @3xl:px-10 @3xl:py-20">
        <div>
          <p className="text-sm font-medium text-[#c4552d]">Open daily from 7 am</p>
          <h2 className="mt-3 text-[clamp(2rem,9cqw,3.6rem)] font-semibold leading-[1.05] tracking-tight">
            Fresh bread, baked every morning.
          </h2>
          <p className="mt-4 max-w-md text-[#2b2420]/70">
            A small neighborhood bakery making honest bread, pastry and coffee. Come by, or order ahead and skip the line.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollInDemo("es-menu")}
              className="rounded-full bg-[#2b2420] px-6 py-3 text-sm font-medium text-[#faf6ef] transition-transform hover:-translate-y-0.5"
            >
              See the menu
            </button>
            <button
              type="button"
              onClick={() => scrollInDemo("es-visit")}
              className="rounded-full border border-[#2b2420]/25 px-6 py-3 text-sm font-medium transition-colors hover:border-[#2b2420]"
            >
              Find us
            </button>
          </div>
        </div>

        {/* Illustration standing in for a photograph */}
        <div aria-hidden="true" className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#f0dcc0]">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#f6c66b]" />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-[#e3c59a]" />
          <div className="absolute bottom-[18%] left-[12%] h-[38%] w-[46%] rounded-[50%_50%_44%_44%] bg-[#b9763f] shadow-[inset_-14px_-10px_0_rgba(0,0,0,0.12)]" />
          <div className="absolute bottom-[40%] left-[22%] h-[3px] w-[10%] rotate-[-28deg] rounded bg-[#f0dcc0]/80" />
          <div className="absolute bottom-[42%] left-[33%] h-[3px] w-[10%] rotate-[-28deg] rounded bg-[#f0dcc0]/80" />
          <div className="absolute bottom-[40%] left-[44%] h-[3px] w-[8%] rotate-[-28deg] rounded bg-[#f0dcc0]/80" />
          <div className="absolute bottom-[18%] right-[10%] h-[30%] w-[24%] rounded-t-[1.2rem] rounded-b-md bg-[#faf6ef] shadow-[inset_0_-10px_0_rgba(196,85,45,0.25)]" />
        </div>
      </section>

      <section id="es-menu" className="bg-white px-5 py-12 @3xl:px-10 @3xl:py-16">
        <h3 className="text-2xl font-semibold tracking-tight">Today&rsquo;s menu</h3>
        <div role="tablist" aria-label="Menu" className="mt-5 inline-flex rounded-full bg-[#faf6ef] p-1">
          {(Object.keys(menu) as Tab[]).map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              onClick={() => setTab(name)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                tab === name ? "bg-[#c4552d] text-white" : "text-[#2b2420]/70 hover:text-[#2b2420]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-4 @3xl:grid-cols-3">
          {menu[tab].map(([name, note]) => (
            <li
              key={name}
              className="rounded-3xl border border-[#2b2420]/10 bg-[#faf6ef] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(43,36,32,0.35)]"
            >
              <p className="text-lg font-semibold">{name}</p>
              <p className="mt-1 text-sm text-[#2b2420]/65">{note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="es-visit" className="grid gap-6 px-5 py-12 @3xl:grid-cols-3 @3xl:px-10 @3xl:py-16">
        {[
          ["Hours", "Monday to Saturday, 7 am to 4 pm. Sunday, 8 am to 1 pm."],
          ["Where", "Your street address appears here, with a map link."],
          ["Order ahead", "Call or message us before 3 pm for next-morning pickup."],
        ].map(([title, text]) => (
          <div key={title}>
            <p className="text-sm font-medium text-[#c4552d]">{title}</p>
            <p className="mt-2 text-[#2b2420]/75">{text}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-[#2b2420]/10 px-5 py-6 text-sm text-[#2b2420]/55 @3xl:px-10">
        Sample content. Your name, words, photos and colors replace everything shown here.
      </footer>
    </div>
  );
}
