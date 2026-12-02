"use client";

import { useEffect, useRef, useState } from "react";
import { jost, playfair } from "./fonts";
import { Photo, SampleForm } from "./shared";

/**
 * Christmas Limited Edition — live example.
 *
 * What the package includes, and so what this example shows: ONE campaign
 * page, a festive design with warm lighting and snowfall, layouts for every
 * screen size, and an order inquiry form.
 * Not included, and so not shown: a shop, a basket or online payment. Gifts
 * are ordered by sending an inquiry.
 *
 * Sample content for a gift studio. The business is fictional.
 */

const gifts = [
  {
    name: "The Evergreen Box",
    price: "48",
    photo: "christmas-gifts",
    alt: "Gifts wrapped in brown paper with green and red ribbons under a Christmas tree",
    text: "Six small gifts wrapped by hand in kraft paper and velvet ribbon.",
    items: ["Spiced orange tea", "Beeswax candle", "Dark chocolate bark"],
  },
  {
    name: "The Candlelight Set",
    price: "72",
    photo: "christmas-candles",
    alt: "Lit candles among dark greenery with soft lights behind",
    text: "Three hand-poured candles for the darkest evenings of the year.",
    items: ["Fir and cedar", "Clove and orange", "Smoked amber"],
    featured: true,
  },
  {
    name: "The Grand Hamper",
    price: "140",
    photo: "christmas-hero",
    alt: "Wrapped gifts with red baubles and pine sprigs on a wooden table",
    position: "object-bottom",
    text: "Everything for Christmas morning, packed in a keepsake box.",
    items: ["Both collections above", "A bottle of mulled cordial", "A hand-written card"],
  },
];

const dates = [
  ["18 Dec", "Last day to enquire", "Send your order enquiry by the end of the day."],
  ["20 Dec", "Wrapped and packed", "Every gift is wrapped by hand, with your note inside."],
  ["23 Dec", "At your door", "Delivered in time to go under the tree."],
];

const serif = "font-[family-name:var(--font-playfair)]";
const label = "text-[0.6875rem] font-medium uppercase tracking-[0.26em]";
const pad = "px-5 @3xl:px-10 @5xl:px-[max(4rem,calc((100cqw-76rem)/2))]";
const gold =
  "inline-flex items-center justify-center rounded-full bg-[#d9b56a] px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-[#0c231c] transition-[background-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#f2d28a] hover:shadow-[0_14px_40px_-12px_rgba(217,181,106,0.7)]";
const ghost =
  "inline-flex items-center justify-center rounded-full border border-[#d9b56a]/60 px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.16em] text-[#f2d28a] transition-colors duration-300 hover:border-[#f2d28a] hover:bg-[#d9b56a]/10";

/** Snowflakes: positions and speeds are fixed numbers, so the page renders the same every time. */
const flakes = Array.from({ length: 30 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  size: 2 + (index % 4),
  duration: 9 + ((index * 7) % 10),
  delay: -((index * 13) % 17),
  opacity: 0.35 + (index % 5) * 0.12,
}));

const bulbs = Array.from({ length: 16 }, (_, index) => ({
  left: 3 + index * 6.2,
  drop: 10 + Math.round(Math.sin((index / 15) * Math.PI) * 16) + (index % 2) * 4,
  color: ["#f2d28a", "#e8604c", "#f6efe0", "#f2d28a"][index % 4],
  delay: (index % 5) * 0.45,
}));

function Star({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0c.5 4.2 3.3 7 7.5 8-4.2 1-7 3.8-7.5 8-.5-4.2-3.3-7-7.5-8C4.7 7 7.5 4.2 8 0Z" fill="currentColor" />
    </svg>
  );
}

function scrollToPart(root: HTMLElement | null, anchor: string) {
  const scroller = root?.closest<HTMLElement>("[data-demo-scroll]");
  const target = root?.querySelector<HTMLElement>(`[data-anchor="${anchor}"]`);
  if (!scroller || !target) return;
  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  scroller.scrollTo({ top: Math.max(0, top - 64), behavior: "smooth" });
}

export function ChristmasDemo() {
  const root = useRef<HTMLDivElement>(null);
  const days = useRef<HTMLSpanElement>(null);
  const [chosen, setChosen] = useState("");

  // Days until the next 25 December, worked out on the visitor's device.
  useEffect(() => {
    const now = new Date();
    let christmas = new Date(now.getFullYear(), 11, 25);
    if (now > christmas) christmas = new Date(now.getFullYear() + 1, 11, 25);
    const left = Math.ceil((christmas.getTime() - now.getTime()) / 86_400_000);
    if (days.current) days.current.textContent = String(left);
  }, []);

  const jump = (anchor: string) => scrollToPart(root.current, anchor);
  const enquire = (gift: string) => {
    setChosen(gift);
    jump("order");
  };

  return (
    <div ref={root} className={`${playfair.variable} ${jost.variable} relative min-h-full overflow-clip bg-[#0c231c] font-[family-name:var(--font-jost)] text-[#f6efe0] antialiased`}>
      {/* Snow: falls over whatever part of the page is on screen */}
      <div aria-hidden="true" className="pointer-events-none sticky top-0 z-30 h-0">
        <div className="absolute inset-x-0 top-0 h-[1100px] overflow-hidden">
          {flakes.map((flake, index) => (
            <span
              key={index}
              className="demo-snow absolute -top-3 rounded-full bg-white"
              style={{
                left: `${flake.left}%`,
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Announcement */}
      <p className={`${label} bg-[#7d1f1f] px-4 py-2.5 text-center text-[#f6efe0]`}>
        <Star className="mr-2 inline h-2.5 w-2.5 text-[#f2d28a]" />
        The Christmas collection · Order enquiries close 18 December
        <Star className="ml-2 inline h-2.5 w-2.5 text-[#f2d28a]" />
      </p>

      {/* Header */}
      <header className={`sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#d9b56a]/20 bg-[#0c231c]/90 py-4 backdrop-blur ${pad}`}>
        <button type="button" onClick={() => root.current?.closest<HTMLElement>("[data-demo-scroll]")?.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2.5">
          <Star className="text-[#d9b56a]" />
          <span className={`${serif} text-[1.3rem] italic leading-none`}>The Winter Atelier</span>
        </button>
        <nav aria-label="Example website" className="hidden items-center gap-8 @3xl:flex">
          {[
            ["Collection", "collection"],
            ["Delivery", "delivery"],
            ["Order", "order"],
          ].map(([name, anchor]) => (
            <button key={anchor} type="button" onClick={() => jump(anchor)} className={`${label} text-[#f6efe0]/75 transition-colors hover:text-[#f2d28a]`}>
              {name}
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => jump("order")} className={`${gold} !px-5 !py-2.5`}>
          Enquire
        </button>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo name="christmas-hero" alt="Wrapped gifts with red baubles and pine sprigs on a wooden table" eager className="demo-kenburns object-bottom" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c231c] via-[#0c231c]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c231c] to-transparent" />
        </div>

        {/* Warm lights that breathe behind the lettering */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="demo-glow absolute left-[8%] top-[18%] h-56 w-56 rounded-full bg-[#f2b25a]/25 blur-3xl" />
          <span className="demo-glow absolute right-[10%] top-[30%] h-72 w-72 rounded-full bg-[#d9b56a]/20 blur-3xl [animation-delay:-3s]" />
          <span className="demo-glow absolute left-[40%] top-[55%] h-48 w-48 rounded-full bg-[#e8604c]/15 blur-3xl [animation-delay:-1.5s]" />
        </div>

        {/* A string of lights */}
        <div aria-hidden="true" className="relative h-14">
          <svg className="absolute inset-x-0 top-0 h-10 w-full" viewBox="0 0 100 10" preserveAspectRatio="none" fill="none">
            <path d="M0 1 Q 25 9 50 5 T 100 2" stroke="#d9b56a" strokeOpacity="0.45" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
          </svg>
          {bulbs.map((bulb, index) => (
            <span
              key={index}
              className="demo-twinkle absolute h-2.5 w-2.5 rounded-full"
              style={{
                left: `${bulb.left}%`,
                top: bulb.drop,
                backgroundColor: bulb.color,
                boxShadow: `0 0 14px 4px ${bulb.color}99`,
                animationDelay: `${bulb.delay}s`,
              }}
            />
          ))}
        </div>

        <div className={`pb-[min(48cqw,25rem)] pt-4 text-center @3xl:pt-6 ${pad}`}>
          <p className={`${label} text-[#f2d28a]`}>Limited holiday collection</p>
          <h2 className={`${serif} mx-auto mt-5 max-w-5xl text-[clamp(2.8rem,10cqw,5.75rem)] leading-[1.04]`}>
            A Christmas worth <em className="demo-gold">unwrapping.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-[#f6efe0]/80">
            Small-batch gifts, wrapped by hand and delivered before Christmas Eve. Made in limited numbers, once a year.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => jump("collection")} className={gold}>
              See the collection
            </button>
            <button type="button" onClick={() => jump("order")} className={ghost}>
              Enquire to order
            </button>
          </div>
          <p className="mt-9 inline-flex items-baseline gap-3 rounded-full border border-[#d9b56a]/35 bg-[#0c231c]/70 px-6 py-2.5 backdrop-blur">
            <span ref={days} className={`${serif} text-3xl italic text-[#f2d28a]`}>
              —
            </span>
            <span className={`${label} text-[#f6efe0]/75`}>days until Christmas</span>
          </p>
        </div>
      </section>

      {/* ---------- Collection ---------- */}
      <section data-anchor="collection" className={`py-16 @3xl:py-24 ${pad}`}>
        <div className="text-center">
          <p className={`${label} text-[#f2d28a]`}>The collection</p>
          <h3 className={`${serif} mt-4 text-[clamp(2.2rem,7.5cqw,4rem)] leading-tight`}>
            Three gifts, <em className="text-[#f2d28a]">made to be given.</em>
          </h3>
        </div>

        <ul className="mt-12 grid gap-6 @3xl:grid-cols-3 @3xl:items-start">
          {gifts.map((gift) => (
            <li
              key={gift.name}
              className={`demo-rise group relative overflow-hidden rounded-[1.75rem] border bg-[#102c23] transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-[#d9b56a]/80 hover:shadow-[0_30px_70px_-30px_rgba(217,181,106,0.45)] ${
                gift.featured ? "border-[#d9b56a]/60 @3xl:-mt-5" : "border-[#d9b56a]/20"
              }`}
            >
              {gift.featured && <span className={`${label} absolute left-5 top-5 z-10 rounded-full bg-[#d9b56a] px-3 py-1.5 text-[#0c231c]`}>Most loved</span>}
              <div className="aspect-[4/3] overflow-hidden">
                <Photo name={gift.photo} alt={gift.alt} className={`transition-transform duration-[1.2s] ease-out group-hover:scale-110 ${gift.position ?? ""}`} />
              </div>
              <div className="p-6 @3xl:p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <p className={`${serif} text-[1.6rem] italic leading-tight`}>{gift.name}</p>
                  <p className="shrink-0 text-sm text-[#f2d28a]">
                    from <span className={`${serif} text-2xl`}>${gift.price}</span>
                  </p>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#f6efe0]/70">{gift.text}</p>
                <ul className="mt-5 space-y-2 border-t border-[#d9b56a]/20 pt-5 text-sm text-[#f6efe0]/80">
                  {gift.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Star className="h-2.5 w-2.5 shrink-0 text-[#d9b56a]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => enquire(gift.name)} className={`${ghost} mt-6 w-full`}>
                  Enquire about this gift
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-[#f6efe0]/55">Gifts are ordered by enquiry. We confirm availability and price by email.</p>
      </section>

      {/* ---------- Delivery ---------- */}
      <section data-anchor="delivery" className={`relative border-y border-[#d9b56a]/25 bg-[#081a15] py-16 @3xl:py-20 ${pad}`}>
        <div className="grid gap-12 @3xl:grid-cols-[0.8fr_1.2fr] @3xl:items-center">
          <div>
            <p className={`${label} text-[#f2d28a]`}>Delivery</p>
            <h3 className={`${serif} mt-4 text-[clamp(2.2rem,7.5cqw,3.75rem)] leading-[1.05]`}>
              Under the tree <em className="text-[#f2d28a]">in time.</em>
            </h3>
            <p className="mt-5 max-w-sm leading-relaxed text-[#f6efe0]/70">Three dates to remember. We will remind you of each one by email.</p>
          </div>
          <ol className="relative grid gap-8 @xl:grid-cols-3 @xl:gap-5">
            <span aria-hidden="true" className="demo-draw absolute left-0 right-0 top-[1.15rem] hidden h-px bg-[#d9b56a]/50 @xl:block" />
            {dates.map(([date, title, text]) => (
              <li key={date} className="relative">
                <span className="demo-twinkle relative z-10 block h-[2.3rem] w-[2.3rem] rounded-full border border-[#d9b56a] bg-[#081a15] p-2.5 text-[#f2d28a]">
                  <Star className="h-full w-full" />
                </span>
                <p className={`${serif} mt-5 text-4xl italic text-[#f2d28a]`}>{date}</p>
                <p className="mt-2 font-medium">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#f6efe0]/65">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Promise ---------- */}
      <section className={`grid items-center gap-10 py-16 @3xl:grid-cols-2 @3xl:py-24 ${pad}`}>
        <div className="demo-rise relative">
          <div className="aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-[#d9b56a]/30">
            <Photo name="christmas-candles" alt="Lit candles among dark greenery with soft lights behind" />
          </div>
          <div className="demo-sway absolute -right-2 -top-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#7d1f1f] text-center shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] @3xl:-right-6">
            <span className={`${serif} text-sm italic leading-tight text-[#f6efe0]`}>
              wrapped
              <br />
              by hand
            </span>
          </div>
        </div>
        <div>
          <p className={`${label} text-[#f2d28a]`}>Our promise</p>
          <p className={`${serif} mt-4 text-[clamp(1.7rem,5.4cqw,2.75rem)] leading-[1.18]`}>
            &ldquo;Every box leaves our table the way we would want to <em className="text-[#f2d28a]">receive it.</em>&rdquo;
          </p>
          <ul className="mt-8 grid gap-4 @xl:grid-cols-3">
            {[
              ["A hand-written note", "Tell us what to say."],
              ["Paper, not plastic", "Kraft, twine and velvet."],
              ["Made in small batches", "When they are gone, they are gone."],
            ].map(([title, text]) => (
              <li key={title} className="border-t border-[#d9b56a]/30 pt-4">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm text-[#f6efe0]/65">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Order inquiry ---------- */}
      <section data-anchor="order" className={`pb-16 @3xl:pb-24 ${pad}`}>
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-[#d9b56a]/40 bg-[#102c23] p-7 shadow-[0_40px_90px_-50px_rgba(217,181,106,0.5)] @3xl:p-12">
          <div className="text-center">
            <Star className="mx-auto h-5 w-5 text-[#d9b56a]" />
            <h3 className={`${serif} mt-4 text-[clamp(2rem,7cqw,3.25rem)] leading-tight`}>
              Enquire to <em className="demo-gold">order.</em>
            </h3>
            <p className="mx-auto mt-3 max-w-md text-[0.9375rem] leading-relaxed text-[#f6efe0]/70">
              Tell us which gift you would like and where it is going. We reply with availability, the final price and how to pay.
            </p>
          </div>
          <div className="mt-9">
            <SampleForm
              key={chosen}
              initial={chosen ? { gift: chosen } : undefined}
              submit="Send order enquiry"
              destination="the shop's inbox"
              fields={[
                { name: "name", label: "Your name", required: true, half: true },
                { name: "email", label: "Email address", type: "email", required: true, half: true },
                { name: "gift", label: "Which gift?", type: "select", options: gifts.map((gift) => gift.name), required: true, half: true },
                { name: "quantity", label: "How many?", placeholder: "1", half: true },
                { name: "message", label: "Delivery address and gift note", type: "textarea" },
              ]}
              classes={{
                label: `${label} mb-2 block text-[#f2d28a]`,
                input:
                  "w-full rounded-xl border border-[#d9b56a]/30 bg-[#0c231c] px-4 py-3 text-[0.9375rem] text-[#f6efe0] outline-none transition-colors placeholder:text-[#f6efe0]/30 focus:border-[#f2d28a] aria-[invalid=true]:border-[#ff9d8a]",
                button: `${gold} w-full`,
                error: "mt-1.5 text-sm text-[#ff9d8a]",
                note: "rounded-2xl border border-[#d9b56a]/50 bg-[#0c231c] p-6 text-center text-[0.9375rem] leading-relaxed",
                noteButton: "mt-4 text-sm text-[#f2d28a] underline underline-offset-4",
              }}
            />
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className={`border-t border-[#d9b56a]/20 py-9 text-center ${pad}`}>
        <p className={`${serif} text-2xl italic`}>The Winter Atelier</p>
        <p className={`${label} mt-3 text-[#f6efe0]/50`}>Merry Christmas, and thank you for giving thoughtfully</p>
        <p className="mx-auto mt-6 max-w-2xl border-t border-[#d9b56a]/15 pt-5 text-xs leading-relaxed text-[#f6efe0]/45">
          Example of the Christmas Limited Edition theme: one campaign page with an order inquiry form. It does not include an
          online shop or payments. The Winter Atelier is not a real business. Your name, words, photographs and colors replace
          everything shown here.
        </p>
      </footer>
    </div>
  );
}
