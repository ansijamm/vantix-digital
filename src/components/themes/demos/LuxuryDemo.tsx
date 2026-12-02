"use client";

import { useContext, useEffect, useState, type CSSProperties } from "react";
import { cormorant, jost } from "./fonts";
import { DemoStill, Photo, SampleForm, useDemoPages } from "./shared";

/**
 * Luxury Signature — live example.
 *
 * What the package includes, and so what this example shows: eight pages, art
 * direction of its own, advanced animation and scroll-driven storytelling,
 * interactions designed for the content (the project index, the materials
 * library, the full-screen menu), content the owner edits, and integrations.
 *
 * Sample content for an interior architecture studio. The business is fictional.
 */

type Page = "home" | "projects" | "case" | "studio" | "services" | "materials" | "journal" | "enquire";

const pages: { id: Page; label: string; note: string }[] = [
  { id: "home", label: "Home", note: "The studio at a glance" },
  { id: "projects", label: "Projects", note: "Selected residences" },
  { id: "case", label: "Casa Ombra", note: "A project in full" },
  { id: "studio", label: "Studio", note: "Who we are" },
  { id: "services", label: "Services", note: "How we work with you" },
  { id: "materials", label: "Materials", note: "The library" },
  { id: "journal", label: "Journal", note: "Notes from the studio" },
  { id: "enquire", label: "Enquire", note: "Begin a conversation" },
];

const projects = [
  { name: "Casa Ombra", place: "Lisbon", year: "2025", kind: "Private residence", photo: "luxury-hero", alt: "A bedroom with a low wooden bed and a warm brown wall" },
  { name: "Villa Lumen", place: "Mallorca", year: "2024", kind: "Kitchen and living", photo: "luxury-kitchen", alt: "A pale kitchen with a stone island and dark stools" },
  { name: "Rue de Sèvres", place: "Paris", year: "2024", kind: "Pied-à-terre", photo: "luxury-detail", alt: "A ceramic vase with dried branches on a black side table" },
];

const materials: { name: string; origin: string; note: string; photo?: string; style?: CSSProperties }[] = [
  { name: "Silver travertine", origin: "Tivoli, Italy", note: "Honed, unfilled, cut across the vein. It carries light the way linen does.", photo: "luxury-material" },
  {
    name: "Smoked oak",
    origin: "Burgundy, France",
    note: "Fumed, brushed and oiled by hand. It darkens with the room and the years.",
    style: { background: "repeating-linear-gradient(91deg,#4a3829 0 3px,#584332 3px 8px,#3f2f22 8px 10px,#4f3c2c 10px 17px)" },
  },
  {
    name: "Belgian linen",
    origin: "Kortrijk, Belgium",
    note: "Stone-washed and heavy. We use it for walls as often as for curtains.",
    style: {
      backgroundColor: "#d8cfc0",
      backgroundImage:
        "repeating-linear-gradient(0deg,rgba(90,70,45,0.14) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(90,70,45,0.12) 0 1px,transparent 1px 3px)",
    },
  },
  {
    name: "Aged bronze",
    origin: "Cast in Porto",
    note: "For the things a hand touches every day: handles, switches, the edge of a stair.",
    style: { background: "linear-gradient(128deg,#4a3823 0%,#a58556 34%,#7a5f3c 52%,#c2a06a 66%,#3e3022 100%)" },
  },
  {
    name: "Lime plaster",
    origin: "Mixed on site",
    note: "Three coats, trowelled soft. No two walls are the same, which is the point.",
    style: { background: "radial-gradient(120% 90% at 20% 10%,#f3ede3 0%,#e4dccf 45%,#d9d0c1 100%)" },
  },
  {
    name: "Nero marquina",
    origin: "Markina, Spain",
    note: "Used sparingly, for weight: a plinth, a hearth, a single basin.",
    style: {
      backgroundColor: "#1b1a19",
      backgroundImage: "linear-gradient(115deg,transparent 44%,rgba(255,255,255,0.22) 45%,transparent 46.5%),linear-gradient(68deg,transparent 70%,rgba(255,255,255,0.12) 70.6%,transparent 72%)",
    },
  },
];

const services = [
  ["Interior architecture", "Plans, sections and every junction drawn. We reshape rooms before we furnish them."],
  ["Furniture and joinery", "Pieces designed for one room and made by workshops we have known for years."],
  ["Art and object curation", "Sourcing, commissioning and placing. The last five percent that makes a house a home."],
  ["Full project direction", "One studio from first sketch to the day the flowers arrive. You make decisions; we carry them out."],
];

const journal = [
  { date: "November", title: "On the colour of shade", text: "Why the darkest room in a house is often the one people love most, and how we design for it." },
  { date: "October", title: "A visit to the travertine quarry", text: "Three days in Tivoli choosing blocks for Villa Lumen, and what the quarrymen taught us about patience." },
  { date: "September", title: "Living with linen walls", text: "A year on, the owners of Rue de Sèvres tell us how the apartment has aged." },
];

const serif = "font-[family-name:var(--font-cormorant)]";
const label = "text-[0.6875rem] font-normal uppercase tracking-[0.28em]";
const pad = "px-6 @3xl:px-12 @5xl:px-[max(5rem,calc((100cqw-84rem)/2))]";
const link =
  "group inline-flex items-center gap-4 text-[0.6875rem] uppercase tracking-[0.28em] transition-colors hover:text-[#9a7b4f] [&>span]:h-px [&>span]:w-10 [&>span]:bg-current [&>span]:transition-[width] [&>span]:duration-500 hover:[&>span]:w-16";
// The sideways gallery snaps to the same left edge as the rest of the page.
const snapPad = "scroll-pl-6 @3xl:scroll-pl-12 @5xl:scroll-pl-[max(5rem,calc((100cqw-84rem)/2))]";
const line = (index: number) => ({ "--d": index }) as CSSProperties;

function Swatch({ item, className = "" }: { item: (typeof materials)[number]; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} style={item.style}>
      {item.photo && <Photo name={item.photo} alt={`${item.name} surface`} />}
    </div>
  );
}

export function LuxuryDemo() {
  const { page, go, root } = useDemoPages<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(0);
  const [material, setMaterial] = useState(0);
  const [service, setService] = useState<number | null>(0);

  const open = (next: Page, anchor?: string) => {
    setMenuOpen(false);
    go(next, anchor);
  };
  // The header floats over the opening photograph, then gets a solid background once that has scrolled away.
  const still = useContext(DemoStill);
  const [atHero, setAtHero] = useState(true);
  useEffect(() => {
    if (still) return;
    const hero = root.current?.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setAtHero(entry.isIntersecting), {
      root: root.current?.closest<HTMLElement>("[data-demo-scroll]") ?? null,
      rootMargin: "-72px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [page, menuOpen, still, root]);
  // Over a photograph the header is drawn in "difference", so it stays readable on any picture.
  const overHero = (page === "home" || page === "case") && !menuOpen && atHero;

  return (
    <div ref={root} className={`${cormorant.variable} ${jost.variable} relative flex min-h-full flex-col bg-[#f4efe7] font-[family-name:var(--font-jost)] font-light text-[#1d1915] antialiased`}>
      {/* ---------- Header: floats over the page ---------- */}
      <header className={`sticky top-0 z-30 h-0 ${overHero ? "mix-blend-difference" : ""}`}>
        <div
          className={`flex items-center justify-between py-5 ${pad} ${
            menuOpen ? "text-[#f4efe7]" : overHero ? "text-white" : "bg-[#f4efe7]/92 text-[#1d1915] backdrop-blur"
          }`}
        >
          <button type="button" onClick={() => open("home")} className={`${serif} text-[1.45rem] font-normal uppercase leading-none tracking-[0.22em]`}>
            Maison Verre
          </button>
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)} className={`${label} flex items-center gap-3`}>
            {menuOpen ? "Close" : "Menu"}
            <span aria-hidden="true" className="relative block h-2.5 w-7">
              <span className={`absolute left-0 top-0 h-px w-7 bg-current transition-transform duration-500 ${menuOpen ? "translate-y-[5px] rotate-[20deg]" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-7 bg-current transition-transform duration-500 ${menuOpen ? "-translate-y-[4px] -rotate-[20deg]" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      {/* ---------- Full-screen menu ---------- */}
      {menuOpen ? (
        <nav aria-label="Example website" className={`demo-page--slow flex flex-1 flex-col justify-between bg-[#1d1915] pb-10 pt-28 text-[#f4efe7] ${pad}`}>
          <ul className="grid gap-x-16 @3xl:grid-cols-2">
            {pages.map((item, index) => (
              <li key={item.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => open(item.id)}
                  aria-current={page === item.id ? "page" : undefined}
                  className="group flex w-full items-baseline justify-between gap-6 py-4 text-left"
                >
                  <span className="demo-mask">
                    <span style={line(index * 0.45)} className={`${serif} text-[clamp(2rem,7cqw,3.4rem)] leading-tight transition-[color,padding] duration-500 group-hover:pl-3 group-hover:italic group-hover:text-[#c9a977] ${page === item.id ? "italic text-[#c9a977]" : ""}`}>
                      {item.label}
                    </span>
                  </span>
                  <span className={`${label} hidden shrink-0 text-white/40 @xl:block`}>{item.note}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className={`${label} mt-10 text-white/40`}>Lisbon · Paris · By appointment</p>
        </nav>
      ) : (
        <main key={page} className="demo-page--slow flex-1">
          {/* ================= Home ================= */}
          {page === "home" && (
            <>
              <section data-hero className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden @3xl:min-h-[44rem]">
                <div className="absolute inset-0 -z-10">
                  <Photo name="luxury-hero" alt="A calm bedroom with a low wooden bed and a warm brown wall" eager className="demo-kenburns" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d1915]/75 via-[#1d1915]/10 to-[#1d1915]/35" />
                </div>
                <div className={`pb-10 text-white @3xl:pb-14 ${pad}`}>
                  <p className={`${label} demo-mask`}>
                    <span style={line(0)}>Interior architecture · Lisbon and Paris</span>
                  </p>
                  <h2 className={`${serif} mt-5 text-[clamp(3.2rem,13cqw,9rem)] font-light leading-[0.92] tracking-[-0.02em]`}>
                    <span className="demo-mask">
                      <span style={line(1)}>Rooms that hold</span>
                    </span>
                    <span className="demo-mask">
                      <span style={line(2)}>
                        their <em>breath.</em>
                      </span>
                    </span>
                  </h2>
                  <div className="mt-9 flex flex-wrap items-end justify-between gap-6 border-t border-white/30 pt-5">
                    <p className="max-w-sm text-[0.9375rem] leading-relaxed text-white/85">
                      We design quiet, exacting interiors for people who live with what they love.
                    </p>
                    <button type="button" onClick={() => open("projects")} className={link}>
                      View the projects <span />
                    </button>
                  </div>
                </div>
              </section>

              {/* Manifesto */}
              <section className={`grid gap-8 py-20 @3xl:grid-cols-[10rem_1fr] @3xl:py-32 ${pad}`}>
                <p className={`${label} text-[#9a7b4f]`}>(01) Philosophy</p>
                <div>
                  <p className={`${serif} demo-rise text-[clamp(1.75rem,5.4cqw,3.5rem)] font-light leading-[1.14] tracking-[-0.01em]`}>
                    A house should not announce itself. It should be discovered slowly: a shadow on plaster, the weight of a bronze
                    handle, a window placed for <em className="text-[#9a7b4f]">one particular hour</em> of the afternoon.
                  </p>
                  <button type="button" onClick={() => open("studio")} className={`${link} mt-10`}>
                    About the studio <span />
                  </button>
                </div>
              </section>

              {/* Selected work, uncovered as the page moves */}
              <section className={`pb-10 ${pad}`}>
                <div className="flex items-baseline justify-between border-b border-[#1d1915]/15 pb-4">
                  <p className={`${label} text-[#9a7b4f]`}>(02) Selected work</p>
                  <p className={`${label} text-[#1d1915]/50`}>2024 — 2025</p>
                </div>

                <button type="button" onClick={() => open("case")} className="group mt-10 block w-full text-left">
                  <div className="demo-unveil aspect-[16/10] overflow-hidden @3xl:aspect-[16/8]">
                    <Photo name="luxury-hero" alt={projects[0].alt} className="demo-drift scale-[1.18] transition-[filter] duration-700 group-hover:brightness-90" />
                  </div>
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                    <p className={`${serif} text-[clamp(2rem,6cqw,3.5rem)] font-light leading-none`}>
                      Casa <em>Ombra</em>
                    </p>
                    <p className={`${label} text-[#1d1915]/55`}>Lisbon · Private residence · 2025</p>
                  </div>
                </button>

                <div className="mt-16 grid gap-12 @3xl:mt-24 @3xl:grid-cols-[1fr_0.72fr] @3xl:items-end @3xl:gap-16">
                  {projects.slice(1).map((item, index) => (
                    <button key={item.name} type="button" onClick={() => open("projects")} className={`group block text-left ${index === 1 ? "@3xl:pb-24" : ""}`}>
                      <div className={`demo-unveil overflow-hidden ${index === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
                        <Photo name={item.photo} alt={item.alt} className="demo-drift scale-[1.18] transition-[filter] duration-700 group-hover:brightness-90" />
                      </div>
                      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                        <p className={`${serif} text-[clamp(1.75rem,4.6cqw,2.6rem)] font-light leading-none`}>{item.name}</p>
                        <p className={`${label} text-[#1d1915]/55`}>
                          {item.place} · {item.year}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Lettering that slides with the page */}
              <div aria-hidden="true" className="overflow-hidden py-14 @3xl:py-24">
                <p className={`${serif} demo-slide whitespace-nowrap text-[clamp(5rem,22cqw,17rem)] font-light italic leading-none text-[#1d1915]/[0.09]`}>
                  Maison Verre — Maison Verre
                </p>
              </div>

              {/* Materials */}
              <section className={`bg-[#1d1915] py-20 text-[#f4efe7] @3xl:py-28 ${pad}`}>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className={`${label} text-[#c9a977]`}>(03) Materials</p>
                    <h3 className={`${serif} mt-5 text-[clamp(2.4rem,8cqw,5rem)] font-light leading-[0.98]`}>
                      Chosen by <em>hand.</em>
                    </h3>
                  </div>
                  <button type="button" onClick={() => open("materials")} className={`${link} hover:!text-[#c9a977]`}>
                    Open the library <span />
                  </button>
                </div>

                <div className="mt-12 grid gap-10 @3xl:grid-cols-[1fr_1.1fr] @3xl:gap-16">
                  <div className="relative aspect-[4/3] @3xl:aspect-auto @3xl:min-h-[24rem]">
                    {materials.slice(0, 4).map((item, index) => (
                      <Swatch
                        key={item.name}
                        item={item}
                        className={`absolute inset-0 transition-[opacity,scale] duration-[900ms] ease-out ${material === index ? "opacity-100" : "scale-105 opacity-0"}`}
                      />
                    ))}
                  </div>
                  <ul role="tablist" aria-label="Materials">
                    {materials.slice(0, 4).map((item, index) => (
                      <li key={item.name} className="border-b border-white/15 first:border-t">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={material === index}
                          onClick={() => setMaterial(index)}
                          onMouseEnter={() => setMaterial(index)}
                          className="w-full py-5 text-left"
                        >
                          <span className="flex items-baseline justify-between gap-4">
                            <span className={`${serif} text-[clamp(1.6rem,4.6cqw,2.4rem)] font-light transition-[color,padding] duration-500 ${material === index ? "pl-3 italic text-[#c9a977]" : ""}`}>
                              {item.name}
                            </span>
                            <span className={`${label} shrink-0 text-white/40`}>{item.origin}</span>
                          </span>
                          <span className={`grid transition-[grid-template-rows] duration-700 ${material === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                            <span className="overflow-hidden">
                              <span className="block max-w-md pl-3 pt-3 text-[0.9375rem] leading-relaxed text-white/65">{item.note}</span>
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Journal and closing */}
              <section className={`grid gap-12 py-20 @3xl:grid-cols-2 @3xl:gap-20 @3xl:py-28 ${pad}`}>
                <div>
                  <p className={`${label} text-[#9a7b4f]`}>(04) Journal</p>
                  <ul className="mt-6 border-t border-[#1d1915]/15">
                    {journal.slice(0, 2).map((item) => (
                      <li key={item.title} className="demo-rise border-b border-[#1d1915]/15">
                        <button type="button" onClick={() => open("journal")} className="group w-full py-6 text-left">
                          <span className={`${label} text-[#1d1915]/50`}>{item.date}</span>
                          <span className={`${serif} mt-2 block text-[1.9rem] font-light leading-tight transition-[padding] duration-500 group-hover:pl-3 group-hover:italic`}>{item.title}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-end">
                  <p className={`${serif} text-[clamp(2.2rem,7cqw,4.25rem)] font-light leading-[1.02]`}>
                    We take on <em className="text-[#9a7b4f]">six</em> residences a year.
                  </p>
                  <button type="button" onClick={() => open("enquire")} className={`${link} mt-9`}>
                    Begin a conversation <span />
                  </button>
                </div>
              </section>
            </>
          )}

          {/* ================= Projects ================= */}
          {page === "projects" && (
            <section className={`pb-20 pt-28 @3xl:pt-36 ${pad}`}>
              <p className={`${label} text-[#9a7b4f]`}>Projects</p>
              <h2 className={`${serif} mt-5 text-[clamp(3rem,11cqw,7.5rem)] font-light leading-[0.95]`}>
                <span className="demo-mask">
                  <span style={line(0)}>
                    Selected <em>residences.</em>
                  </span>
                </span>
              </h2>

              <div className="mt-14 grid gap-12 @3xl:grid-cols-[1.15fr_0.85fr] @3xl:gap-16">
                <ul className="border-t border-[#1d1915]/15">
                  {projects.map((item, index) => (
                    <li key={item.name} className="border-b border-[#1d1915]/15">
                      <button
                        type="button"
                        onClick={() => open("case")}
                        onMouseEnter={() => setHovered(index)}
                        onFocus={() => setHovered(index)}
                        className="group grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-7 text-left @3xl:grid-cols-[3rem_1fr_auto]"
                      >
                        <span className={`${label} text-[#1d1915]/40`}>0{index + 1}</span>
                        <span className={`${serif} text-[clamp(2.1rem,6.4cqw,3.6rem)] font-light leading-none transition-[padding,color] duration-500 @3xl:whitespace-nowrap ${hovered === index ? "@3xl:pl-4 @3xl:italic @3xl:text-[#9a7b4f]" : ""}`}>
                          {item.name}
                        </span>
                        <span className={`${label} col-start-2 leading-relaxed text-[#1d1915]/55 @3xl:col-start-auto @3xl:max-w-[11rem] @3xl:text-right`}>
                          {item.kind}
                          <br />
                          {item.place} · {item.year}
                        </span>
                        <span className="col-span-2 mt-4 block aspect-[16/10] overflow-hidden @3xl:hidden">
                          <Photo name={item.photo} alt={item.alt} />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                {/* The picture follows the project under the pointer. */}
                <div className="relative hidden @3xl:block">
                  <div className="sticky top-24 aspect-[4/5] overflow-hidden">
                    {projects.map((item, index) => (
                      <div key={item.name} className={`absolute inset-0 transition-[opacity,scale] duration-[900ms] ease-out ${hovered === index ? "opacity-100" : "scale-105 opacity-0"}`}>
                        <Photo name={item.photo} alt={item.alt} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ================= Case study ================= */}
          {page === "case" && (
            <>
              <section data-hero className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden @3xl:min-h-[38rem]">
                <div className="absolute inset-0 -z-10">
                  <Photo name="luxury-hero" alt={projects[0].alt} eager className="demo-kenburns" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d1915]/80 via-transparent to-[#1d1915]/40" />
                </div>
                <div className={`pb-10 text-white ${pad}`}>
                  <p className={label}>Project · Lisbon · 2025</p>
                  <h2 className={`${serif} mt-4 text-[clamp(3.4rem,14cqw,9rem)] font-light leading-[0.92]`}>
                    <span className="demo-mask">
                      <span style={line(0)}>
                        Casa <em>Ombra</em>
                      </span>
                    </span>
                  </h2>
                </div>
              </section>

              <section className={`grid gap-10 py-16 @3xl:grid-cols-[0.8fr_1.2fr] @3xl:gap-20 @3xl:py-24 ${pad}`}>
                <dl className="grid h-fit grid-cols-2 gap-x-8 gap-y-6 border-t border-[#1d1915]/15 pt-6">
                  {[
                    ["Type", "Private residence"],
                    ["Size", "340 m²"],
                    ["Scope", "Architecture, joinery, curation"],
                    ["Duration", "22 months"],
                  ].map(([name, value]) => (
                    <div key={name}>
                      <dt className={`${label} text-[#9a7b4f]`}>{name}</dt>
                      <dd className="mt-2">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <p className={`${serif} text-[clamp(1.6rem,4.6cqw,2.6rem)] font-light leading-[1.2]`}>
                    A nineteenth-century townhouse on a steep street, rebuilt around the way light falls down its stairwell.
                  </p>
                  <p className="mt-7 max-w-xl leading-relaxed text-[#1d1915]/70">
                    The owners asked for a house that felt cool in August and warm in January. We answered with lime plaster,
                    smoked oak and a bedroom the colour of late afternoon. Nothing shines. Everything is meant to be touched.
                  </p>
                </div>
              </section>

              {/* Gallery: drag or swipe sideways */}
              <section className="pb-6">
                <p className={`${label} ${pad} text-[#1d1915]/50`}>Drag or swipe →</p>
                <div className={`mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:none] ${pad} ${snapPad}`} tabIndex={0} role="region" aria-label="Project gallery">
                  {[
                    ["luxury-hero", "The bedroom, late afternoon", "aspect-[4/3]", "w-[78%] @3xl:w-[52%]"],
                    ["luxury-detail", "Ceramic and bronze, on a black plinth", "aspect-[4/5]", "w-[58%] @3xl:w-[32%]"],
                    ["luxury-kitchen", "The kitchen in travertine and greige lacquer", "aspect-[4/3]", "w-[78%] @3xl:w-[52%]"],
                    ["luxury-material", "Silver travertine, cut across the vein", "aspect-[4/5]", "w-[58%] @3xl:w-[32%]"],
                  ].map(([photo, caption, ratio, width]) => (
                    <figure key={photo} className={`shrink-0 snap-start ${width}`}>
                      <div className={`overflow-hidden ${ratio}`}>
                        <Photo name={photo} alt={caption} />
                      </div>
                      <figcaption className={`${label} mt-4 text-[#1d1915]/55`}>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section className={`flex flex-wrap items-end justify-between gap-6 border-t border-[#1d1915]/15 py-14 ${pad}`}>
                <div>
                  <p className={`${label} text-[#9a7b4f]`}>Next project</p>
                  <button type="button" onClick={() => open("projects")} className={`${serif} mt-3 text-[clamp(2.4rem,8cqw,5rem)] font-light leading-none transition-[padding] duration-500 hover:pl-3 hover:italic`}>
                    Villa Lumen
                  </button>
                </div>
                <button type="button" onClick={() => open("enquire")} className={link}>
                  Enquire about a project <span />
                </button>
              </section>
            </>
          )}

          {/* ================= Studio ================= */}
          {page === "studio" && (
            <section className={`pb-20 pt-28 @3xl:pt-36 ${pad}`}>
              <p className={`${label} text-[#9a7b4f]`}>Studio</p>
              <h2 className={`${serif} mt-5 max-w-4xl text-[clamp(2.8rem,10cqw,6.5rem)] font-light leading-[0.98]`}>
                <span className="demo-mask">
                  <span style={line(0)}>Eleven people,</span>
                </span>
                <span className="demo-mask">
                  <span style={line(1)}>
                    two cities, <em>one table.</em>
                  </span>
                </span>
              </h2>
              <div className="mt-14 grid gap-12 @3xl:grid-cols-[0.9fr_1.1fr] @3xl:gap-20">
                <div className="demo-unveil aspect-[4/5] overflow-hidden">
                  <Photo name="luxury-detail" alt={projects[2].alt} className="demo-drift scale-[1.18]" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className={`${serif} text-[clamp(1.5rem,4.2cqw,2.3rem)] font-light leading-[1.22]`}>
                    Maison Verre is a studio of architects, makers and one very patient project director. We work on few houses
                    at a time, and we stay with them until the last lamp is placed.
                  </p>
                  <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#1d1915]/15 pt-6">
                    {[
                      ["6", "Residences a year"],
                      ["14", "Workshops we trust"],
                      ["2", "Studios"],
                    ].map(([value, text]) => (
                      <div key={text}>
                        <dd className={`${serif} text-[clamp(2.6rem,8cqw,4.5rem)] font-light leading-none`}>{value}</dd>
                        <dt className={`${label} mt-3 text-[#1d1915]/55`}>{text}</dt>
                      </div>
                    ))}
                  </dl>
                  <button type="button" onClick={() => open("services")} className={`${link} mt-10`}>
                    How we work <span />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* ================= Services ================= */}
          {page === "services" && (
            <section className={`pb-20 pt-28 @3xl:pt-36 ${pad}`}>
              <p className={`${label} text-[#9a7b4f]`}>Services</p>
              <h2 className={`${serif} mt-5 text-[clamp(3rem,11cqw,7.5rem)] font-light leading-[0.95]`}>
                <span className="demo-mask">
                  <span style={line(0)}>
                    From sketch to <em>key.</em>
                  </span>
                </span>
              </h2>
              <ul className="mt-14 border-t border-[#1d1915]/15">
                {services.map(([title, text], index) => (
                  <li key={title} className="border-b border-[#1d1915]/15">
                    <button
                      type="button"
                      aria-expanded={service === index}
                      onClick={() => setService(service === index ? null : index)}
                      className="grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 text-left"
                    >
                      <span className={`${label} text-[#9a7b4f]`}>0{index + 1}</span>
                      <span className={`${serif} text-[clamp(1.9rem,5.6cqw,3.25rem)] font-light leading-none transition-[padding] duration-500 ${service === index ? "pl-3 italic" : ""}`}>{title}</span>
                      <span aria-hidden="true" className={`${serif} text-3xl font-light transition-transform duration-500 ${service === index ? "rotate-45" : ""}`}>
                        +
                      </span>
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-700 ${service === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-8 pl-16 text-[1.0625rem] leading-relaxed text-[#1d1915]/70">{text}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => open("enquire")} className={`${link} mt-12`}>
                Begin a conversation <span />
              </button>
            </section>
          )}

          {/* ================= Materials ================= */}
          {page === "materials" && (
            <section className={`pb-20 pt-28 @3xl:pt-36 ${pad}`}>
              <p className={`${label} text-[#9a7b4f]`}>Materials</p>
              <h2 className={`${serif} mt-5 text-[clamp(3rem,11cqw,7.5rem)] font-light leading-[0.95]`}>
                <span className="demo-mask">
                  <span style={line(0)}>
                    The <em>library.</em>
                  </span>
                </span>
              </h2>
              <p className="mt-6 max-w-lg leading-relaxed text-[#1d1915]/70">Six materials we return to, and why. Hover or tap to turn them over.</p>
              <ul className="mt-12 grid gap-5 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {materials.map((item, index) => (
                  <li key={item.name} className="demo-rise">
                    <button type="button" className="group relative block aspect-[4/5] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7b4f]">
                      <Swatch item={item} className="absolute inset-0 transition-transform duration-[1.4s] ease-out group-hover:scale-110 group-focus:scale-110" />
                      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1d1915]/70 via-[#1d1915]/5 to-[#1d1915]/35" />
                      <span className="absolute inset-0 flex flex-col justify-between bg-[#1d1915]/0 p-6 text-white transition-colors duration-700 group-hover:bg-[#1d1915]/75 group-focus:bg-[#1d1915]/75">
                        <span className={label}>0{index + 1}</span>
                        <span>
                          <span className={`${serif} block text-[2rem] font-light leading-none`}>{item.name}</span>
                          <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 group-hover:grid-rows-[1fr] group-focus:grid-rows-[1fr]">
                            <span className="overflow-hidden">
                              <span className={`${label} mt-3 block text-[#c9a977]`}>{item.origin}</span>
                              <span className="mt-3 block text-sm leading-relaxed text-white/80">{item.note}</span>
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ================= Journal ================= */}
          {page === "journal" && (
            <section className={`pb-20 pt-28 @3xl:pt-36 ${pad}`}>
              <p className={`${label} text-[#9a7b4f]`}>Journal</p>
              <h2 className={`${serif} mt-5 text-[clamp(3rem,11cqw,7.5rem)] font-light leading-[0.95]`}>
                <span className="demo-mask">
                  <span style={line(0)}>
                    Notes from the <em>studio.</em>
                  </span>
                </span>
              </h2>
              <p className={`${label} mt-6 text-[#1d1915]/50`}>Written and published by the studio in its own editor</p>
              <ul className="mt-12 border-t border-[#1d1915]/15">
                {journal.map((item, index) => (
                  <li key={item.title} className="demo-rise grid gap-x-10 gap-y-3 border-b border-[#1d1915]/15 py-9 @3xl:grid-cols-[8rem_1fr_1fr]">
                    <span className={`${label} text-[#9a7b4f]`}>
                      0{index + 1} · {item.date}
                    </span>
                    <span className={`${serif} text-[clamp(1.9rem,5cqw,2.75rem)] font-light leading-[1.05]`}>{item.title}</span>
                    <span className="leading-relaxed text-[#1d1915]/70">{item.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ================= Enquire ================= */}
          {page === "enquire" && (
            <section className={`grid gap-14 pb-20 pt-28 @3xl:grid-cols-2 @3xl:gap-20 @3xl:pt-36 ${pad}`}>
              <div>
                <p className={`${label} text-[#9a7b4f]`}>Enquire</p>
                <h2 className={`${serif} mt-5 text-[clamp(3rem,11cqw,6.5rem)] font-light leading-[0.95]`}>
                  <span className="demo-mask">
                    <span style={line(0)}>Begin a</span>
                  </span>
                  <span className="demo-mask">
                    <span style={line(1)}>
                      <em>conversation.</em>
                    </span>
                  </span>
                </h2>
                <p className="mt-7 max-w-md leading-relaxed text-[#1d1915]/70">
                  Tell us about the house and how you hope to live in it. A partner of the studio replies personally.
                </p>
                <dl className="mt-10 grid gap-5 border-t border-[#1d1915]/15 pt-6">
                  {[
                    ["Lisbon", "Rua das Flores. By appointment."],
                    ["Paris", "Rue de Sèvres. By appointment."],
                  ].map(([name, value]) => (
                    <div key={name} className="flex gap-8">
                      <dt className={`${label} w-16 pt-1 text-[#9a7b4f]`}>{name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <SampleForm
                submit="Send enquiry"
                destination="the studio's inbox and its client records"
                fields={[
                  { name: "name", label: "Your name", required: true, half: true },
                  { name: "email", label: "Email address", type: "email", required: true, half: true },
                  { name: "place", label: "Where is the property?", half: true },
                  { name: "kind", label: "Type of project", type: "select", options: services.map(([title]) => title), half: true },
                  { name: "message", label: "Tell us about the house", type: "textarea", required: true },
                ]}
                classes={{
                  label: `${label} mb-2 block text-[#1d1915]/55`,
                  input:
                    "w-full border-0 border-b border-[#1d1915]/25 bg-transparent px-0 py-3 text-base font-light outline-none transition-colors focus:border-[#9a7b4f] aria-[invalid=true]:border-[#a3392b]",
                  button:
                    "mt-2 border border-[#1d1915] px-9 py-4 text-[0.6875rem] uppercase tracking-[0.28em] transition-colors duration-500 hover:bg-[#1d1915] hover:text-[#f4efe7]",
                  error: "mt-1.5 text-sm text-[#a3392b]",
                  note: "border border-[#9a7b4f]/50 bg-white/50 p-7 leading-relaxed",
                  noteButton: "mt-5 text-[0.6875rem] uppercase tracking-[0.28em] text-[#9a7b4f] underline underline-offset-8",
                }}
              />
            </section>
          )}
        </main>
      )}

      {/* ---------- Footer ---------- */}
      {!menuOpen && (
        <footer className={`bg-[#1d1915] py-12 text-[#f4efe7] ${pad}`}>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <p className={`${serif} text-[clamp(2.2rem,8cqw,4.5rem)] font-light uppercase leading-none tracking-[0.14em]`}>Maison Verre</p>
            <nav aria-label="Example website footer" className="flex max-w-md flex-wrap gap-x-7 gap-y-3">
              {pages.map((item) => (
                <button key={item.id} type="button" onClick={() => open(item.id)} className={`${label} text-white/55 transition-colors hover:text-[#c9a977]`}>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <p className="mt-10 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/40">
            Example of the Luxury Signature theme: eight pages, scroll-driven storytelling, custom interactions and content the
            owner edits. Maison Verre is not a real business. Your name, words, photographs and colors replace everything shown here.
          </p>
        </footer>
      )}
    </div>
  );
}
