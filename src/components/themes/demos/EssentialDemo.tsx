"use client";

import { useState } from "react";
import { dmSans, dmSerif } from "./fonts";
import { Photo, SampleForm, useDemoPages } from "./shared";

/**
 * Essential Studio — live example.
 *
 * What the package includes, and so what this example shows: four pages, a
 * design styled to the brand, gentle hover and scroll effects, a contact form.
 * Nothing else: no online ordering, no booking, no content editor.
 *
 * Sample content for a neighborhood bakery. The business is fictional.
 */

type Page = "home" | "menu" | "story" | "visit";

const pages: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "story", label: "Our story" },
  { id: "visit", label: "Visit" },
];

const menu = {
  Bread: [
    ["Country sourdough", "Slow-fermented for two days, crisp crust", "8.50"],
    ["Seeded rye", "Dense and nutty, keeps for a week", "9.00"],
    ["Olive focaccia", "Baked in trays every morning, sold by the slice", "4.50"],
    ["Milk loaf", "Soft, golden and made for toast", "7.00"],
  ],
  Pastry: [
    ["Butter croissant", "Folded by hand over three days", "4.25"],
    ["Cinnamon knot", "Soft, sticky, best eaten warm", "4.75"],
    ["Almond tart", "With whatever fruit is in season", "6.00"],
    ["Morning bun", "Orange zest and brown sugar", "4.50"],
  ],
  Coffee: [
    ["House filter", "A new single origin each month", "3.50"],
    ["Flat white", "Double shot, silky milk", "4.50"],
    ["Cold brew", "Steeped for eighteen hours", "4.75"],
    ["Hot chocolate", "Dark chocolate, whole milk", "4.50"],
  ],
} as const;

type Tab = keyof typeof menu;

const favorites = [
  { photo: "essential-loaf", alt: "A round sourdough loaf on a wooden board", name: "Country sourdough", note: "Out of the oven at 6:30 every morning.", price: "8.50" },
  { photo: "essential-pastry", alt: "Golden croissants cooling on a rack", name: "Butter croissant", note: "Thirty-two layers, folded by hand.", price: "4.25" },
  { photo: "essential-cafe", alt: "Croissants and two coffees on a wooden table", name: "Flat white", note: "Made with beans from a roaster down the road.", price: "4.50" },
];

const hours = [
  ["Monday to Friday", "7 am – 4 pm"],
  ["Saturday", "7 am – 3 pm"],
  ["Sunday", "8 am – 1 pm"],
];

const serif = "font-[family-name:var(--font-dm-serif)]";
const pad = "px-5 @3xl:px-10 @5xl:px-[max(3.5rem,calc((100cqw-76rem)/2))]";
const solid =
  "inline-flex items-center justify-center rounded-full bg-[#c4552d] px-6 py-3 text-sm font-medium text-white transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-[#ab4722]";
const outline =
  "inline-flex items-center justify-center rounded-full border border-[#2b2420]/25 px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-[#2b2420] hover:bg-[#2b2420] hover:text-[#faf6ef]";

function Wheat() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c4552d" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22V8" />
      <path d="M12 8c-1.8-1.6-1.8-4.2 0-6 1.8 1.8 1.8 4.4 0 6Z" />
      <path d="M12 13c-2.4.2-4.3-1.2-5-3.5 2.4-.2 4.3 1.2 5 3.5Z" />
      <path d="M12 13c2.4.2 4.3-1.2 5-3.5-2.4-.2-4.3 1.2-5 3.5Z" />
      <path d="M12 18c-2.4.2-4.3-1.2-5-3.5 2.4-.2 4.3 1.2 5 3.5Z" />
      <path d="M12 18c2.4.2 4.3-1.2 5-3.5-2.4-.2-4.3 1.2-5 3.5Z" />
    </svg>
  );
}

export function EssentialDemo() {
  const { page, go, root } = useDemoPages<Page>("home");
  const [tab, setTab] = useState<Tab>("Bread");
  const [menuOpen, setMenuOpen] = useState(false);

  const open = (next: Page, anchor?: string) => {
    setMenuOpen(false);
    go(next, anchor);
  };

  return (
    <div
      ref={root}
      className={`${dmSans.variable} ${dmSerif.variable} flex min-h-full flex-col bg-[#faf6ef] font-[family-name:var(--font-dm-sans)] text-[#2b2420] antialiased`}
    >
      {/* ---------- Header ---------- */}
      <header className={`sticky top-0 z-20 border-b border-[#2b2420]/10 bg-[#faf6ef]/95 backdrop-blur ${pad}`}>
        <div className="flex items-center justify-between gap-4 py-4">
          <button type="button" onClick={() => open("home")} className="flex items-center gap-2 text-left">
            <Wheat />
            <span className={`${serif} text-[1.35rem] leading-none`}>Maple Street Bakery</span>
          </button>

          <nav aria-label="Example website" className="hidden items-center gap-8 text-sm @3xl:flex">
            {pages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => open(item.id)}
                aria-current={page === item.id ? "page" : undefined}
                className={`relative py-1 transition-colors hover:text-[#c4552d] ${
                  page === item.id ? "text-[#c4552d] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#c4552d]" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="rounded-full border border-[#2b2420]/20 px-4 py-2 text-sm font-medium @3xl:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Example website" className="demo-page grid gap-1 border-t border-[#2b2420]/10 py-3 @3xl:hidden">
            {pages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => open(item.id)}
                aria-current={page === item.id ? "page" : undefined}
                className={`rounded-xl px-3 py-2.5 text-left text-lg ${page === item.id ? "bg-[#c4552d]/10 text-[#c4552d]" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main key={page} className="demo-page flex-1">
        {/* ================= Home ================= */}
        {page === "home" && (
          <>
            <section className={`grid items-center gap-10 py-12 @3xl:grid-cols-[1.05fr_1fr] @3xl:py-16 @5xl:py-20 ${pad}`}>
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-[#c4552d]/10 px-3.5 py-1.5 text-sm font-medium text-[#c4552d]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c4552d]" />
                  Open daily from 7 am
                </p>
                <h2 className={`${serif} mt-5 text-[clamp(2.4rem,9.5cqw,4.4rem)] leading-[1.02]`}>
                  Fresh bread, baked <em className="text-[#c4552d]">every morning.</em>
                </h2>
                <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-[#2b2420]/70">
                  A small neighborhood bakery making honest bread, pastry and coffee. Come by early: the sourdough is usually gone
                  by noon.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => open("menu")} className={solid}>
                    See the menu
                  </button>
                  <button type="button" onClick={() => open("visit")} className={outline}>
                    Find us
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[5/4] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(43,36,32,0.45)]">
                  <Photo name="essential-hero" alt="Rustic loaves of bread on a baker's table" eager />
                </div>
                <div className="absolute -bottom-5 left-5 max-w-[15rem] rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_-18px_rgba(43,36,32,0.4)] @3xl:-left-6">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#c4552d]">Today&rsquo;s bake</p>
                  <p className={`${serif} mt-1 text-xl leading-tight`}>Country sourdough</p>
                  <p className="mt-1 text-sm text-[#2b2420]/60">Out of the oven at 6:30</p>
                </div>
              </div>
            </section>

            <section className={`mt-6 border-y border-[#2b2420]/10 bg-white py-8 ${pad}`}>
              <ul className="grid gap-6 @3xl:grid-cols-3">
                {[
                  ["Baked from 4 am", "Everything on the counter was made this morning."],
                  ["Flour from local mills", "Stone-ground, and you can taste it."],
                  ["A family bakery", "The same hands behind the counter every day."],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-4">
                    <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#f1b24a]" />
                    <div>
                      <p className="font-medium">{title}</p>
                      <p className="mt-1 text-sm text-[#2b2420]/65">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={`py-14 @3xl:py-20 ${pad}`}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h3 className={`${serif} text-[clamp(1.9rem,6cqw,2.75rem)] leading-tight`}>This week&rsquo;s favorites</h3>
                <button type="button" onClick={() => open("menu")} className="text-sm font-medium text-[#c4552d] underline-offset-4 hover:underline">
                  See the full menu →
                </button>
              </div>
              <ul className="mt-8 grid gap-6 @2xl:grid-cols-3">
                {favorites.map((item) => (
                  <li
                    key={item.name}
                    className="demo-fade group overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_rgba(43,36,32,0.06)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-28px_rgba(43,36,32,0.45)]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <Photo name={item.photo} alt={item.alt} className="transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className={`${serif} text-[1.35rem] leading-tight`}>{item.name}</p>
                        <p className="shrink-0 font-medium text-[#c4552d]">${item.price}</p>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#2b2420]/65">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className={`grid items-center gap-10 bg-[#f3e9d9] py-14 @3xl:grid-cols-2 @3xl:py-20 ${pad}`}>
              <div className="demo-fade aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Photo name="essential-cafe" alt="Croissants and two coffees on a wooden table" />
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Our story</p>
                <p className={`${serif} mt-4 text-[clamp(1.6rem,5.2cqw,2.4rem)] leading-[1.15]`}>
                  &ldquo;We bake the bread we want to eat ourselves, and we sell what is left.&rdquo;
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-[#2b2420]/70">
                  Two ovens, one long table and a street that smells of butter before sunrise.
                </p>
                <button type="button" onClick={() => open("story")} className={`${outline} mt-7`}>
                  Read our story
                </button>
              </div>
            </section>

            <section className={`grid gap-8 py-14 @3xl:grid-cols-[1fr_auto] @3xl:items-center @3xl:py-16 ${pad}`}>
              <div>
                <h3 className={`${serif} text-[clamp(1.8rem,5.5cqw,2.5rem)] leading-tight`}>Come and say hello.</h3>
                <dl className="mt-5 grid max-w-md gap-2 text-[#2b2420]/75">
                  {hours.map(([day, time]) => (
                    <div key={day} className="flex justify-between gap-6 border-b border-dashed border-[#2b2420]/15 pb-2">
                      <dt>{day}</dt>
                      <dd className="font-medium text-[#2b2420]">{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <button type="button" onClick={() => open("visit", "message")} className={solid}>
                Send us a message
              </button>
            </section>
          </>
        )}

        {/* ================= Menu ================= */}
        {page === "menu" && (
          <section className={`py-12 @3xl:py-16 ${pad}`}>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Menu</p>
            <h2 className={`${serif} mt-3 text-[clamp(2.2rem,8cqw,3.75rem)] leading-[1.05]`}>Baked today.</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-[#2b2420]/70">
              The menu follows the season, so there is always something new on the counter.
            </p>

            <div role="tablist" aria-label="Menu" className="mt-8 inline-flex rounded-full bg-white p-1 shadow-[0_1px_0_rgba(43,36,32,0.08)]">
              {(Object.keys(menu) as Tab[]).map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={tab === name}
                  onClick={() => setTab(name)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                    tab === name ? "bg-[#c4552d] text-white" : "text-[#2b2420]/70 hover:text-[#2b2420]"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-10 @3xl:grid-cols-[1.2fr_1fr] @3xl:items-start">
              <ul key={tab} className="demo-page">
                {menu[tab].map(([name, note, price]) => (
                  <li key={name} className="flex items-baseline gap-4 border-b border-[#2b2420]/10 py-5 first:border-t">
                    <div className="min-w-0 flex-1">
                      <p className={`${serif} text-[1.35rem] leading-tight`}>{name}</p>
                      <p className="mt-1 text-sm text-[#2b2420]/65">{note}</p>
                    </div>
                    <p className="shrink-0 font-medium text-[#c4552d]">${price}</p>
                  </li>
                ))}
              </ul>
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] @3xl:sticky @3xl:top-24">
                <Photo
                  name={tab === "Bread" ? "essential-loaf" : tab === "Pastry" ? "essential-pastry" : "essential-cafe"}
                  alt={
                    tab === "Bread"
                      ? "A round sourdough loaf on a wooden board"
                      : tab === "Pastry"
                        ? "Golden croissants cooling on a rack"
                        : "Croissants and two coffees on a wooden table"
                  }
                />
              </div>
            </div>
          </section>
        )}

        {/* ================= Our story ================= */}
        {page === "story" && (
          <>
            <section className={`py-12 @3xl:py-16 ${pad}`}>
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Our story</p>
              <h2 className={`${serif} mt-3 max-w-3xl text-[clamp(2.2rem,8cqw,3.75rem)] leading-[1.05]`}>
                Two ovens, one long table, and a lot of butter.
              </h2>
              <div className="mt-10 aspect-[16/9] overflow-hidden rounded-[2rem]">
                <Photo name="essential-hero" alt="Rustic loaves of bread on a baker's table" />
              </div>
              <div className="mt-10 grid gap-8 @3xl:grid-cols-2">
                <p className="text-[1.0625rem] leading-relaxed text-[#2b2420]/75">
                  Maple Street Bakery started with a borrowed oven and a queue of neighbors. We still mix every dough by feel and
                  shape every loaf by hand, because that is the only way we know to make bread that tastes like something.
                </p>
                <p className="text-[1.0625rem] leading-relaxed text-[#2b2420]/75">
                  We buy flour from mills we can drive to, butter from a dairy we have visited, and coffee from a roaster down the
                  road. Nothing clever. Just good ingredients and enough time.
                </p>
              </div>
            </section>
            <section className={`bg-white py-12 @3xl:py-16 ${pad}`}>
              <ul className="grid gap-8 @3xl:grid-cols-3">
                {[
                  ["01", "Made by hand", "No shortcuts, no improvers, no frozen dough."],
                  ["02", "Made today", "What does not sell goes to the shelter on Elm Row."],
                  ["03", "Made for the street", "We know most customers by name, and their order too."],
                ].map(([number, title, text]) => (
                  <li key={number} className="demo-fade border-t-2 border-[#c4552d] pt-5">
                    <p className="text-sm font-medium text-[#c4552d]">{number}</p>
                    <p className={`${serif} mt-2 text-2xl`}>{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#2b2420]/65">{text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* ================= Visit ================= */}
        {page === "visit" && (
          <section className={`py-12 @3xl:py-16 ${pad}`}>
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Visit</p>
            <h2 className={`${serif} mt-3 text-[clamp(2.2rem,8cqw,3.75rem)] leading-[1.05]`}>Find us on Maple Street.</h2>

            <div className="mt-10 grid gap-10 @3xl:grid-cols-2">
              <div>
                <div className="rounded-3xl bg-white p-7">
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Opening hours</p>
                  <dl className="mt-4 grid gap-2.5">
                    {hours.map(([day, time]) => (
                      <div key={day} className="flex justify-between gap-6 border-b border-dashed border-[#2b2420]/15 pb-2.5">
                        <dt className="text-[#2b2420]/75">{day}</dt>
                        <dd className="font-medium">{time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="mt-5 rounded-3xl bg-white p-7">
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4552d]">Where</p>
                  <p className={`${serif} mt-3 text-2xl leading-tight`}>12 Maple Street</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2b2420]/65">
                    Your own address, phone number and a link to the map appear here.
                  </p>
                </div>
              </div>

              <div data-anchor="message" className="rounded-3xl bg-[#f3e9d9] p-7 @3xl:p-9">
                <h3 className={`${serif} text-[1.75rem] leading-tight`}>Send us a message</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2b2420]/70">
                  A big order, a question, or just hello. We answer the same day.
                </p>
                <div className="mt-6">
                  <SampleForm
                    submit="Send message"
                    destination="the bakery's inbox"
                    fields={[
                      { name: "name", label: "Your name", required: true, half: true },
                      { name: "email", label: "Email address", type: "email", required: true, half: true },
                      { name: "message", label: "Your message", type: "textarea", required: true },
                    ]}
                    classes={{
                      label: "mb-1.5 block text-sm font-medium",
                      input:
                        "w-full rounded-xl border border-[#2b2420]/15 bg-white px-4 py-3 text-[0.9375rem] outline-none transition-colors focus:border-[#c4552d] aria-[invalid=true]:border-[#b3261e]",
                      button: solid,
                      error: "mt-1.5 text-sm text-[#b3261e]",
                      note: "rounded-2xl bg-white p-6 text-[0.9375rem] leading-relaxed",
                      noteButton: "mt-4 text-sm font-medium text-[#c4552d] underline underline-offset-4",
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ---------- Footer ---------- */}
      <footer className={`border-t border-[#2b2420]/10 bg-[#2b2420] py-10 text-[#faf6ef] ${pad}`}>
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className={`${serif} text-2xl`}>Maple Street Bakery</p>
            <p className="mt-2 text-sm text-[#faf6ef]/60">12 Maple Street · Open daily from 7 am</p>
          </div>
          <nav aria-label="Example website footer" className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            {pages.map((item) => (
              <button key={item.id} type="button" onClick={() => open(item.id)} className="text-[#faf6ef]/75 underline-offset-4 hover:text-white hover:underline">
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#faf6ef]/50">
          Example of the Essential Studio theme: four pages and a contact form. Maple Street Bakery is not a real business. Your
          name, words, photographs and colors replace everything shown here.
        </p>
      </footer>
    </div>
  );
}
