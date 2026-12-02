"use client";

import { useState } from "react";
import { archivo } from "./fonts";
import { CountUp, Photo, SampleForm, useDemoPages, type SampleFormClasses } from "./shared";

/**
 * Modern Professional — live example.
 *
 * What the package includes, and so what this example shows: six pages, each
 * with its own layout; interactive sections and page transitions; a contact
 * form; content the owner updates themselves (the journal and the timetable);
 * and one integration (here, a newsletter sign-up).
 * Not included, and so not shown: online booking, payments, a shop.
 *
 * Sample content for a strength studio. The business is fictional.
 */

type Page = "home" | "programs" | "studio" | "timetable" | "journal" | "contact";

const pages: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "programs", label: "Programs" },
  { id: "studio", label: "Studio" },
  { id: "timetable", label: "Timetable" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
];

const programs = [
  {
    name: "Foundations",
    tag: "Start here",
    photo: "modern-weights",
    alt: "A row of kettlebells on the gym floor",
    text: "Six weeks that teach you to squat, hinge, press and carry properly. Small groups, patient coaching, no ego.",
    facts: [
      ["Length", "6 weeks"],
      ["Sessions", "2 a week"],
      ["Group", "8 people"],
    ],
    level: 1,
  },
  {
    name: "Strength",
    tag: "Most popular",
    photo: "modern-hero",
    alt: "A rack of dumbbells",
    text: "Barbell training on a twelve-week plan written around you. You lift, we track, the numbers go up.",
    facts: [
      ["Length", "12 weeks"],
      ["Sessions", "3 a week"],
      ["Group", "10 people"],
    ],
    level: 2,
  },
  {
    name: "Conditioning",
    tag: "High energy",
    photo: "modern-detail",
    alt: "A hand in a cloud of lifting chalk",
    text: "Forty-five minutes of sleds, rowers and carries. Built to make you fitter without wrecking you for tomorrow.",
    facts: [
      ["Length", "Ongoing"],
      ["Sessions", "Drop in"],
      ["Group", "12 people"],
    ],
    level: 2,
  },
  {
    name: "Performance",
    tag: "By application",
    photo: "modern-hero",
    alt: "A rack of dumbbells",
    text: "For lifters and athletes with a date in the diary. Individual programming and weekly video review.",
    facts: [
      ["Length", "16 weeks"],
      ["Sessions", "4 a week"],
      ["Group", "6 people"],
    ],
    level: 3,
  },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
type Day = (typeof days)[number];

const sessions: Record<Day, [string, string, string, string][]> = {
  Mon: [
    ["06:30", "Strength", "60 min", "All levels"],
    ["12:15", "Conditioning", "45 min", "All levels"],
    ["18:00", "Foundations", "60 min", "Beginners"],
    ["19:15", "Strength", "60 min", "All levels"],
  ],
  Tue: [
    ["06:30", "Conditioning", "45 min", "All levels"],
    ["17:30", "Mobility", "40 min", "All levels"],
    ["18:30", "Performance", "90 min", "By application"],
  ],
  Wed: [
    ["06:30", "Strength", "60 min", "All levels"],
    ["12:15", "Conditioning", "45 min", "All levels"],
    ["18:00", "Foundations", "60 min", "Beginners"],
    ["19:15", "Strength", "60 min", "All levels"],
  ],
  Thu: [
    ["06:30", "Conditioning", "45 min", "All levels"],
    ["18:30", "Performance", "90 min", "By application"],
  ],
  Fri: [
    ["06:30", "Strength", "60 min", "All levels"],
    ["12:15", "Mobility", "40 min", "All levels"],
    ["17:30", "Open gym", "120 min", "Members"],
  ],
  Sat: [
    ["08:00", "Conditioning", "45 min", "All levels"],
    ["09:15", "Foundations", "60 min", "Beginners"],
    ["10:30", "Open gym", "120 min", "Members"],
  ],
};

const articles = [
  { date: "12 Nov", read: "4 min", title: "Why we still teach the hinge first", text: "Every good lift starts at the hips. Here is how we coach it in week one, and why we will not skip it." },
  { date: "28 Oct", read: "6 min", title: "Three sessions a week is enough", text: "More is not better. What a realistic training week looks like for someone with a job and a family." },
  { date: "09 Oct", read: "3 min", title: "The winter timetable is here", text: "Two new early sessions, a longer Saturday open gym and a mobility class on Friday lunchtimes." },
  { date: "21 Sep", read: "5 min", title: "What to eat before you train", text: "Simple, boring and effective. Our coaches share what they actually eat on a training day." },
];

const faqs = [
  ["I have never lifted before. Where do I start?", "With Foundations. It assumes nothing, and it is where most of our members began."],
  ["How big are the groups?", "Between six and twelve people, depending on the program. Small enough for a coach to watch every rep."],
  ["Can I try a session first?", "Yes. Send us a message from the contact page and we will arrange a trial session."],
];

const LIME = "#c6f432";
const display = "font-extrabold uppercase leading-[0.9] tracking-[-0.01em] [font-stretch:66%]";
const label = "text-[0.6875rem] font-semibold uppercase tracking-[0.2em]";
const pad = "px-5 @3xl:px-10 @5xl:px-[max(3.5rem,calc((100cqw-78rem)/2))]";
const photoTone = "grayscale contrast-[1.15]";
const lime =
  "inline-flex items-center justify-center gap-2 bg-[#c6f432] px-6 py-3.5 text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-[#0b0c0d] transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-white";
const line =
  "inline-flex items-center justify-center gap-2 border border-white/25 px-6 py-3.5 text-[0.8125rem] font-bold uppercase tracking-[0.12em] transition-colors duration-300 hover:border-[#c6f432] hover:text-[#c6f432]";

const formClasses: SampleFormClasses = {
  label: `${label} mb-2 block text-white/60`,
  input:
    "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-[0.9375rem] text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#c6f432] aria-[invalid=true]:border-[#ff8a7a] [&>option]:text-black",
  button: lime,
  error: "mt-1.5 text-sm text-[#ff8a7a]",
  note: "border border-[#c6f432]/50 bg-[#c6f432]/[0.07] p-6 text-[0.9375rem] leading-relaxed text-white",
  noteButton: "mt-4 text-sm font-semibold text-[#c6f432] underline underline-offset-4",
};

function Peak() {
  return (
    <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true">
      <path d="M1 19 9.5 3l5 9 3-5L25 19Z" fill={LIME} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** A small note that marks the parts of the example the owner edits themselves. */
function Editable({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-2 border border-white/15 px-3 py-1.5 text-xs text-white/60">
      <span className="h-1.5 w-1.5 rounded-full bg-[#c6f432]" />
      {children}
    </p>
  );
}

export function ModernDemo() {
  const { page, go, root } = useDemoPages<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [program, setProgram] = useState(1);
  const [day, setDay] = useState<Day>("Mon");
  const [faq, setFaq] = useState<number | null>(0);
  const [article, setArticle] = useState<number | null>(null);

  const open = (next: Page, anchor?: string) => {
    setMenuOpen(false);
    go(next, anchor);
  };
  const current = programs[program];

  return (
    <div ref={root} className={`${archivo.variable} flex min-h-full flex-col bg-[#0b0c0d] font-[family-name:var(--font-archivo)] text-[#f2f3ee] antialiased`}>
      {/* ---------- Header ---------- */}
      <header className={`sticky top-0 z-20 border-b border-white/10 bg-[#0b0c0d]/90 backdrop-blur-md ${pad}`}>
        <div className="flex items-center justify-between gap-4 py-4">
          <button type="button" onClick={() => open("home")} className="flex items-center gap-2.5">
            <Peak />
            <span className="text-xl font-extrabold uppercase tracking-[0.04em] [font-stretch:80%]">Northpeak</span>
          </button>

          <nav aria-label="Example website" className="hidden items-center gap-7 @5xl:flex">
            {pages.slice(1, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => open(item.id)}
                aria-current={page === item.id ? "page" : undefined}
                className={`${label} relative py-2 transition-colors hover:text-[#c6f432] ${
                  page === item.id ? "text-[#c6f432] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#c6f432]" : "text-white/70"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden @2xl:block">
              <button type="button" onClick={() => open("contact")} className={`${lime} !px-5 !py-2.5`}>
                Try a session
              </button>
            </span>
            <button
              type="button"
              className={`${label} border border-white/25 px-4 py-2.5 @5xl:hidden`}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Example website" className="demo-page--wipe grid border-t border-white/10 py-4 @5xl:hidden">
            {pages.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => open(item.id)}
                aria-current={page === item.id ? "page" : undefined}
                className={`flex items-baseline gap-4 py-2 text-left ${display} text-[2rem] ${page === item.id ? "text-[#c6f432]" : ""}`}
              >
                <span className="font-mono text-xs font-normal tracking-normal text-white/40 [font-stretch:100%]">0{index + 1}</span>
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main key={page} className="demo-page--wipe flex-1">
        {/* ================= Home ================= */}
        {page === "home" && (
          <>
            <section className="relative isolate overflow-hidden">
              <div className="absolute inset-0 -z-10">
                <Photo name="modern-hero" alt="" eager className={`${photoTone} brightness-[0.55]`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0d] via-[#0b0c0d]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0d]/80 to-transparent" />
              </div>

              <div className={`pb-10 pt-16 @3xl:pb-14 @3xl:pt-28 ${pad}`}>
                <p className={`${label} flex items-center gap-3 text-[#c6f432]`}>
                  <span className="h-px w-10 bg-[#c6f432]" />
                  Strength and conditioning studio
                </p>
                <h2 className={`${display} mt-6 text-[clamp(3.4rem,17cqw,10.5rem)]`}>
                  Stronger
                  <br />
                  <span className="text-[#c6f432]">by design.</span>
                </h2>
                <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-white/75">
                  Coached strength training in small groups. A plan written for you, a coach who watches every rep, and numbers
                  that go up.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => open("programs")} className={lime}>
                    See the programs <Arrow />
                  </button>
                  <button type="button" onClick={() => open("studio")} className={line}>
                    Visit the studio
                  </button>
                </div>

                <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
                  {[
                    [38, "", "Coached sessions a week"],
                    [12, "", "People at most per class"],
                    [6, "", "Coaches on the floor"],
                  ].map(([value, suffix, text]) => (
                    <div key={String(text)}>
                      <dd className={`${display} text-[clamp(2.2rem,8cqw,4rem)] text-white`}>
                        <CountUp to={Number(value)} suffix={String(suffix)} />
                      </dd>
                      <dt className="mt-2 text-xs leading-snug text-white/55 @3xl:text-sm">{text}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* Moving band */}
            <div aria-hidden="true" className="overflow-hidden bg-[#c6f432] py-3 text-[#0b0c0d]">
              <div className={`demo-ticker flex w-max gap-10 whitespace-nowrap ${display} text-2xl`}>
                {Array.from({ length: 2 }).map((_, copy) => (
                  <span key={copy} className="flex gap-10">
                    {["Strength", "Conditioning", "Mobility", "Recovery", "Strength", "Conditioning", "Mobility", "Recovery"].map((word, index) => (
                      <span key={index} className="flex items-center gap-10">
                        {word}
                        <span className="h-2 w-2 rotate-45 bg-[#0b0c0d]" />
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>

            {/* Program switcher */}
            <section className={`py-16 @3xl:py-24 ${pad}`}>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className={`${label} text-[#c6f432]`}>01 / Programs</p>
                  <h3 className={`${display} mt-4 text-[clamp(2.4rem,9cqw,5rem)]`}>Pick your plan.</h3>
                </div>
                <button type="button" onClick={() => open("programs")} className={`${label} flex items-center gap-2 text-white/70 hover:text-[#c6f432]`}>
                  All programs <Arrow />
                </button>
              </div>

              <div className="mt-10 grid gap-8 @3xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @3xl:gap-12">
                <div role="tablist" aria-label="Programs" className="border-t border-white/15">
                  {programs.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={program === index}
                      onClick={() => setProgram(index)}
                      onMouseEnter={() => setProgram(index)}
                      className={`group flex w-full items-center justify-between gap-4 border-b border-white/15 py-5 text-left transition-[padding,color] duration-300 ${
                        program === index ? "pl-4 text-[#c6f432]" : "text-white/55 hover:text-white"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs">0{index + 1}</span>
                        <span className={`${display} text-[clamp(1.9rem,6.5cqw,3.25rem)]`}>{item.name}</span>
                      </span>
                      <span className={`transition-[opacity,translate] duration-300 ${program === index ? "opacity-100" : "-translate-x-2 opacity-0"}`}>
                        <Arrow />
                      </span>
                    </button>
                  ))}
                </div>

                <div key={program} role="tabpanel" className="demo-page--wipe">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo name={current.photo} alt={current.alt} className={photoTone} />
                    <span className={`${label} absolute left-0 top-0 bg-[#c6f432] px-3 py-1.5 text-[#0b0c0d]`}>{current.tag}</span>
                  </div>
                  <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/75">{current.text}</p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
                    {current.facts.map(([name, value]) => (
                      <div key={name}>
                        <dt className={`${label} text-white/45`}>{name}</dt>
                        <dd className="mt-1.5 font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex items-center gap-3">
                    <span className={`${label} text-white/45`}>Intensity</span>
                    <span className="flex gap-1.5" aria-label={`Intensity ${current.level} of 3`}>
                      {[1, 2, 3].map((step) => (
                        <span key={step} className={`h-1.5 w-9 ${step <= current.level ? "bg-[#c6f432]" : "bg-white/15"}`} />
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Method */}
            <section className={`border-y border-white/10 bg-[#111315] py-16 @3xl:py-24 ${pad}`}>
              <p className={`${label} text-[#c6f432]`}>02 / Method</p>
              <h3 className={`${display} mt-4 max-w-3xl text-[clamp(2.4rem,9cqw,5rem)]`}>Assess. Build. Test.</h3>
              <ol className="mt-12 grid gap-10 @3xl:grid-cols-3 @3xl:gap-8">
                {[
                  ["Assess", "Your first session is a conversation and a movement screen. We find out where you are before we plan where you are going."],
                  ["Build", "A written plan, coached sessions and a logbook. Small jumps, every week, for as long as it takes."],
                  ["Test", "Every twelve weeks we measure. You see the difference in black and white, then we plan the next block."],
                ].map(([title, text], index) => (
                  <li key={title} className="demo-rise">
                    <span className={`${display} block text-[4.5rem] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)]`}>0{index + 1}</span>
                    <p className={`${display} mt-3 text-3xl`}>{title}</p>
                    <span className="demo-draw mt-4 block h-0.5 w-full bg-[#c6f432]" />
                    <p className="mt-4 leading-relaxed text-white/65">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Journal teaser (content the owner edits) */}
            <section className={`py-16 @3xl:py-24 ${pad}`}>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className={`${label} text-[#c6f432]`}>03 / Journal</p>
                  <h3 className={`${display} mt-4 text-[clamp(2.4rem,9cqw,5rem)]`}>From the floor.</h3>
                </div>
                <Editable>Written and published by the studio, no developer needed</Editable>
              </div>
              <ul className="mt-10 grid gap-px bg-white/10 @3xl:grid-cols-3">
                {articles.slice(0, 3).map((item, index) => (
                  <li key={item.title} className="bg-[#0b0c0d]">
                    <button
                      type="button"
                      onClick={() => {
                        setArticle(index);
                        open("journal");
                      }}
                      className="group flex h-full w-full flex-col p-6 text-left transition-colors duration-300 hover:bg-[#c6f432] hover:text-[#0b0c0d] @3xl:p-8"
                    >
                      <span className="font-mono text-xs opacity-60">
                        {item.date} · {item.read}
                      </span>
                      <span className="mt-5 text-2xl font-bold leading-tight [font-stretch:85%]">{item.title}</span>
                      <span className="mt-3 flex-1 text-sm leading-relaxed opacity-65">{item.text}</span>
                      <span className={`${label} mt-6 flex items-center gap-2`}>
                        Read <Arrow />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            {/* Newsletter (the one integration) */}
            <section className={`grid gap-8 border-t border-white/10 bg-[#111315] py-14 @3xl:grid-cols-2 @3xl:items-center @3xl:py-16 ${pad}`}>
              <div>
                <h3 className={`${display} text-[clamp(2rem,7cqw,3.5rem)]`}>
                  One email a month. <span className="text-[#c6f432]">No noise.</span>
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-white/65">Training notes, timetable changes and the occasional recipe.</p>
                <div className="mt-5">
                  <Editable>Integration example: a sign-up connected to your mailing list</Editable>
                </div>
              </div>
              <SampleForm
                submit="Sign me up"
                destination="your mailing list"
                fields={[{ name: "email", label: "Email address", type: "email", required: true, placeholder: "you@example.com" }]}
                classes={formClasses}
              />
            </section>
          </>
        )}

        {/* ================= Programs ================= */}
        {page === "programs" && (
          <>
            <section className={`pb-6 pt-14 @3xl:pt-20 ${pad}`}>
              <p className={`${label} text-[#c6f432]`}>Programs</p>
              <h2 className={`${display} mt-4 text-[clamp(3rem,13cqw,8rem)]`}>
                Four ways <span className="text-[#c6f432]">in.</span>
              </h2>
            </section>
            <section className={`pb-16 ${pad}`}>
              <ul className="grid gap-px bg-white/10 @3xl:grid-cols-2">
                {programs.map((item, index) => (
                  <li key={item.name} className="group relative overflow-hidden bg-[#0b0c0d] p-7 @3xl:p-10">
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <Photo name={item.photo} alt="" className={`${photoTone} scale-105 brightness-[0.3] transition-transform duration-[1.2s] group-hover:scale-100`} />
                    </div>
                    <div className="relative">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-white/50">0{index + 1}</span>
                        <span className={`${label} border border-[#c6f432]/60 px-2.5 py-1 text-[#c6f432]`}>{item.tag}</span>
                      </div>
                      <p className={`${display} mt-8 text-[clamp(2.4rem,8cqw,4rem)]`}>{item.name}</p>
                      <p className="mt-4 max-w-md leading-relaxed text-white/70">{item.text}</p>
                      <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-white/15 pt-5">
                        {item.facts.map(([name, value]) => (
                          <div key={name}>
                            <dt className={`${label} text-white/45`}>{name}</dt>
                            <dd className="mt-1.5 font-semibold">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className={`border-t border-white/10 bg-[#111315] py-14 @3xl:py-20 ${pad}`}>
              <div className="grid gap-10 @3xl:grid-cols-[0.8fr_1.2fr]">
                <h3 className={`${display} text-[clamp(2.2rem,8cqw,4rem)]`}>Good questions.</h3>
                <div className="border-t border-white/15">
                  {faqs.map(([question, answer], index) => (
                    <div key={question} className="border-b border-white/15">
                      <button
                        type="button"
                        aria-expanded={faq === index}
                        onClick={() => setFaq(faq === index ? null : index)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-[#c6f432]"
                      >
                        {question}
                        <span aria-hidden="true" className={`text-2xl font-light text-[#c6f432] transition-transform duration-300 ${faq === index ? "rotate-45" : ""}`}>
                          +
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-500 ${faq === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          <p className="pb-6 leading-relaxed text-white/65">{answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button type="button" onClick={() => open("contact")} className={`${lime} mt-10`}>
                Ask about a trial session <Arrow />
              </button>
            </section>
          </>
        )}

        {/* ================= Studio ================= */}
        {page === "studio" && (
          <>
            <section className={`pt-14 @3xl:pt-20 ${pad}`}>
              <p className={`${label} text-[#c6f432]`}>The studio</p>
              <h2 className={`${display} mt-4 text-[clamp(3rem,13cqw,8rem)]`}>
                Built for <span className="text-[#c6f432]">lifting.</span>
              </h2>
            </section>
            <section className={`grid gap-4 py-10 @3xl:grid-cols-[1.5fr_1fr] ${pad}`}>
              <div className="aspect-[16/11] overflow-hidden">
                <Photo name="modern-weights" alt="A row of kettlebells on the gym floor" className={`${photoTone} demo-drift scale-[1.16]`} />
              </div>
              <div className="grid gap-4">
                <div className="aspect-[16/10] overflow-hidden @3xl:aspect-auto">
                  <Photo name="modern-detail" alt="A hand in a cloud of lifting chalk" className={photoTone} />
                </div>
                <div className="flex flex-col justify-between bg-[#c6f432] p-7 text-[#0b0c0d]">
                  <p className={`${display} text-5xl`}>
                    <CountUp to={420} /> m²
                  </p>
                  <p className="mt-6 text-sm font-medium leading-relaxed">Of training floor, with eight lifting platforms and a 20-metre sled track.</p>
                </div>
              </div>
            </section>
            <section className={`pb-16 @3xl:pb-24 ${pad}`}>
              <ul className="grid gap-x-10 border-t border-white/15 @3xl:grid-cols-2">
                {[
                  ["Eight platforms", "Competition bars, calibrated plates and room to miss a lift safely."],
                  ["Conditioning lane", "Sleds, rowers, bikes and a rig for carries and pulls."],
                  ["Recovery room", "Mobility tools, a quiet corner and decent coffee."],
                  ["Changing rooms", "Showers, lockers and towels. Come before work, leave ready for it."],
                ].map(([title, text]) => (
                  <li key={title} className="demo-rise flex gap-5 border-b border-white/15 py-6">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#c6f432]" />
                    <div>
                      <p className="text-xl font-bold [font-stretch:85%]">{title}</p>
                      <p className="mt-1.5 leading-relaxed text-white/65">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* ================= Timetable ================= */}
        {page === "timetable" && (
          <section className={`py-14 @3xl:py-20 ${pad}`}>
            <p className={`${label} text-[#c6f432]`}>Timetable</p>
            <h2 className={`${display} mt-4 text-[clamp(3rem,13cqw,8rem)]`}>
              This <span className="text-[#c6f432]">week.</span>
            </h2>
            <div className="mt-6">
              <Editable>The studio changes this timetable itself in the content editor</Editable>
            </div>

            <div role="tablist" aria-label="Day" className="mt-9 grid grid-cols-6 border border-white/15">
              {days.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={day === name}
                  onClick={() => setDay(name)}
                  className={`${label} border-r border-white/15 py-3.5 transition-colors duration-300 last:border-r-0 ${
                    day === name ? "bg-[#c6f432] text-[#0b0c0d]" : "text-white/60 hover:text-white"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <ul key={day} role="tabpanel" className="demo-page--wipe mt-2">
              {sessions[day].map(([time, name, length, level]) => (
                <li
                  key={time + name}
                  className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-1 border-b border-white/15 py-5 transition-[padding,background-color] duration-300 hover:bg-white/[0.04] hover:pl-3 @3xl:grid-cols-[7rem_1fr_8rem_10rem]"
                >
                  <span className={`${display} text-3xl text-[#c6f432] @3xl:text-4xl`}>{time}</span>
                  <span className="text-xl font-bold [font-stretch:85%] @3xl:text-2xl">{name}</span>
                  <span className="col-start-2 text-sm text-white/55 @3xl:col-start-auto">{length}</span>
                  <span className="col-start-2 text-sm text-white/55 @3xl:col-start-auto @3xl:text-right">{level}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-white/55">
              New here? Your first session is arranged with a coach. Send us a message and we will find a time that suits you.
            </p>
            <button type="button" onClick={() => open("contact")} className={`${lime} mt-6`}>
              Get in touch <Arrow />
            </button>
          </section>
        )}

        {/* ================= Journal ================= */}
        {page === "journal" && (
          <section className={`py-14 @3xl:py-20 ${pad}`}>
            <p className={`${label} text-[#c6f432]`}>Journal</p>
            <h2 className={`${display} mt-4 text-[clamp(3rem,13cqw,8rem)]`}>
              From the <span className="text-[#c6f432]">floor.</span>
            </h2>
            <div className="mt-6">
              <Editable>Written and published by the studio, no developer needed</Editable>
            </div>
            <ul className="mt-10 border-t border-white/15">
              {articles.map((item, index) => (
                <li key={item.title} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-expanded={article === index}
                    onClick={() => setArticle(article === index ? null : index)}
                    className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 text-left @3xl:grid-cols-[8rem_1fr_auto]"
                  >
                    <span className="col-span-2 font-mono text-xs text-white/50 @3xl:col-span-1">
                      {item.date} · {item.read}
                    </span>
                    <span className={`text-2xl font-bold leading-tight transition-colors [font-stretch:85%] group-hover:text-[#c6f432] @3xl:text-3xl ${article === index ? "text-[#c6f432]" : ""}`}>
                      {item.title}
                    </span>
                    <span aria-hidden="true" className={`text-2xl font-light text-[#c6f432] transition-transform duration-300 ${article === index ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-500 ${article === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 text-[1.0625rem] leading-relaxed text-white/70 @3xl:pl-[9.5rem]">
                        {item.text} The full article would continue here, with your own photographs.
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ================= Contact ================= */}
        {page === "contact" && (
          <section className={`grid gap-12 py-14 @3xl:grid-cols-2 @3xl:py-20 ${pad}`}>
            <div>
              <p className={`${label} text-[#c6f432]`}>Contact</p>
              <h2 className={`${display} mt-4 text-[clamp(3rem,13cqw,7rem)]`}>
                Come and <span className="text-[#c6f432]">lift.</span>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-white/70">
                Tell us a little about your training so far. A coach replies within a day to arrange your first session.
              </p>
              <dl className="mt-10 grid gap-5 border-t border-white/15 pt-6">
                {[
                  ["Where", "Unit 4, Harbour Works. Your address and a map link appear here."],
                  ["Open", "Monday to Friday 6 am – 9 pm · Saturday 8 am – 1 pm"],
                ].map(([name, value]) => (
                  <div key={name}>
                    <dt className={`${label} text-white/45`}>{name}</dt>
                    <dd className="mt-1.5 text-white/85">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border border-white/15 bg-[#111315] p-6 @3xl:p-9">
              <SampleForm
                submit="Send message"
                destination="the studio's inbox"
                fields={[
                  { name: "name", label: "Your name", required: true, half: true },
                  { name: "email", label: "Email address", type: "email", required: true, half: true },
                  { name: "interest", label: "I am interested in", type: "select", options: programs.map((item) => item.name) },
                  { name: "message", label: "Your training so far", type: "textarea", required: true },
                ]}
                classes={formClasses}
              />
            </div>
          </section>
        )}
      </main>

      {/* ---------- Footer ---------- */}
      <footer className={`border-t border-white/10 py-10 ${pad}`}>
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <Peak />
            <span className="text-xl font-extrabold uppercase tracking-[0.04em] [font-stretch:80%]">Northpeak</span>
          </div>
          <nav aria-label="Example website footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {pages.map((item) => (
              <button key={item.id} type="button" onClick={() => open(item.id)} className={`${label} text-white/60 hover:text-[#c6f432]`}>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/45">
          Example of the Modern Professional theme: six pages, content the owner edits, a contact form and one integration.
          Northpeak is not a real business. Your name, words, photographs and colors replace everything shown here.
        </p>
      </footer>
    </div>
  );
}
