import type { Metadata } from "next";

/**
 * /brand — the Vantlix Digital logo system on one page, for review and download.
 * It is not linked from the menu and search engines are asked not to index it.
 */

export const metadata: Metadata = {
  title: "Brand identity",
  description: "The Vantlix Digital logo system: emblem, wordmark, lockups, colors and typography.",
  robots: { index: false, follow: false },
};

const FILE = "/brand/vantlix-digital";

type Finish = { id: "silver" | "white" | "graphite" | "black"; name: string; note: string; dark: boolean };

const finishes: Finish[] = [
  { id: "silver", name: "Metallic silver", note: "Primary. For black and dark backgrounds.", dark: true },
  { id: "white", name: "White", note: "One color. For dark backgrounds and photographs.", dark: true },
  { id: "graphite", name: "Graphite metal", note: "For white and light backgrounds.", dark: false },
  { id: "black", name: "Black", note: "One color. For light backgrounds and print.", dark: false },
];

const lockups = [
  { id: "logo-horizontal", name: "Horizontal logo", use: "Website header, email signatures, documents", width: "w-[min(100%,34rem)]" },
  { id: "logo-stacked", name: "Stacked logo", use: "Covers, social posts, promotional material", width: "w-[min(70%,15rem)]" },
  { id: "emblem", name: "Emblem", use: "Small spaces, app icons, watermarks", width: "w-28" },
  { id: "wordmark", name: "Wordmark", use: "Where the emblem already appears nearby", width: "w-[min(100%,30rem)]" },
];

/** Alternative directions shown for review. Files are in public/brand/options/. */
const options = [
  {
    id: "a",
    name: "Wing",
    mood: "Bold, confident, automotive",
    emblem: "One solid V whose arms open into two blades. A single strong shape that reads from a distance.",
    lettering: "Heavy capitals leaning forward, with DIGITAL drawn lighter beside them.",
    finish: "Polished chrome with a dark horizon line, like a car badge.",
  },
  {
    id: "b",
    name: "Diamond",
    mood: "Calm, jewel-like, luxurious",
    emblem: "A chevron cradling a cut stone. Together the two pieces form one jewel.",
    lettering: "Fine capitals with generous spacing, in the manner of a jewelry house.",
    finish: "Warm platinum satin. Softer and warmer than chrome.",
  },
  {
    id: "c",
    name: "Pixel",
    mood: "Modern, sharp, digital",
    emblem: "A chiselled V whose right arm breaks away into rising pixels.",
    lettering: "Even, medium-weight capitals. Both words carry the same weight, with a thin divider.",
    finish: "Flat white with no gradient. Clean on any dark background.",
  },
];

const palette = [
  ["Ink", "#050506"],
  ["Carbon", "#0a0a0c"],
  ["Charcoal", "#111113"],
  ["Graphite", "#1a1a1d"],
  ["Steel", "#2b2b30"],
  ["Smoke", "#7c7e85"],
  ["Ash", "#9c9ea5"],
  ["Silver", "#c7c9ce"],
  ["Platinum", "#e6e7ea"],
  ["Snow", "#f5f5f6"],
];

function Tile({ dark, children, className = "" }: { dark: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border p-8 ${
        dark ? "border-white/10 bg-ink" : "border-black/10 bg-snow"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function BrandPage() {
  return (
    <div className="pb-28 pt-[calc(var(--header-h)+4rem)]">
      <div className="shell">
        <p className="eyebrow">Brand identity</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.03] tracking-[-0.035em] text-snow">
          The Vantlix Digital <em className="accent">logo system.</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">
          An original identity drawn for Vantlix Digital. Every file below is a scalable SVG with a transparent background, and
          each has a matching PNG export.
        </p>

        {/* ---------- New directions, awaiting a choice ---------- */}
        <section aria-labelledby="options" className="mt-20">
          <h2 id="options" className="eyebrow !text-[#e5c07b]">
            New directions — choose one
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ash">
            Three different directions for the emblem, the lettering and the finish. None of them is on the website yet. The
            current logo is further down this page for comparison.
          </p>

          <div className="mt-10 space-y-8">
            {options.map((option) => {
              const base = `/brand/options/option-${option.id}`;
              return (
                <article key={option.id} className="rounded-3xl border border-white/10 bg-carbon p-5 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-3xl font-light tracking-[-0.02em] text-snow">
                      <span className="text-ash">Option {option.id.toUpperCase()}</span> — {option.name}
                    </h3>
                    <p className="text-sm text-ash">{option.mood}</p>
                  </div>

                  <div className="mt-6 grid gap-4 lg:grid-cols-3">
                    <Tile dark className="aspect-square">
                      <img src={`${base}-emblem.svg`} alt={`Option ${option.id.toUpperCase()} emblem`} className="w-4/5" />
                    </Tile>
                    <div className="grid gap-4 lg:col-span-2">
                      <Tile dark className="min-h-40">
                        <img src={`${base}-logo-horizontal.svg`} alt={`Option ${option.id.toUpperCase()} horizontal logo`} className="w-[min(100%,36rem)]" />
                      </Tile>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Tile dark={false} className="min-h-32">
                          <img src={`${base}-logo-horizontal-black.svg`} alt={`Option ${option.id.toUpperCase()} in black`} className="w-full max-w-72" />
                        </Tile>
                        <Tile dark className="min-h-32 items-end gap-5">
                          {[64, 40, 24, 16].map((size) => (
                            <img key={size} src={`${base}-emblem.svg`} alt={`Option ${option.id.toUpperCase()} at ${size} pixels`} width={size} height={size} />
                          ))}
                        </Tile>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-3">
                    {[
                      ["Emblem", option.emblem],
                      ["Lettering", option.lettering],
                      ["Finish", option.finish],
                    ].map(([label, text]) => (
                      <div key={label} className="border-t border-white/10 pt-4">
                        <dt className="eyebrow">{label}</dt>
                        <dd className="mt-2 leading-relaxed text-platinum">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>

          <p className="eyebrow mt-16">Current logo, for comparison</p>
        </section>

        {/* ---------- Concept ---------- */}
        <section aria-labelledby="concept" className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="concept" className="eyebrow">
              01 — The idea
            </h2>
            <p className="mt-5 text-3xl font-light tracking-[-0.02em] text-snow">The Vantage Cut</p>
            <p className="mt-4 leading-relaxed text-ash">
              A bold blade and a fine V, separated by one precise cut. The outline is a symmetric V. The contrast between the
              heavy left stroke and the fine right stroke comes from classical lettering, and the single clean incision stands
              for precision. In metal, the three faces catch the light differently, so the mark reads as folded steel.
            </p>
            <p className="mt-4 leading-relaxed text-ash">
              The wordmark is drawn by hand from straight strokes, not typed in a font. VANTLIX carries the weight, DIGITAL is
              lighter and more widely spaced.
            </p>
          </div>
          <Tile dark className="aspect-square lg:col-span-4 lg:col-start-7">
            <img src={`${FILE}-emblem-silver.svg`} alt="Vantlix Digital emblem" className="w-3/4" />
          </Tile>
        </section>

        {/* ---------- Weight studies ---------- */}
        <section aria-labelledby="studies" className="mt-24">
          <h2 id="studies" className="eyebrow">
            02 — Weight studies
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ash">
            Three weights of the same idea were compared. Standard was chosen for the logo. Bold is used only for the browser
            icon, where the mark is a few pixels tall.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["fine", "Fine", "Most delicate. Loses the cut below about 40 pixels."],
              ["standard", "Standard — chosen", "Balanced. Clear from 24 pixels upward."],
              ["bold", "Bold", "Strongest. Reserved for the favicon."],
            ].map(([id, name, note]) => (
              <figure key={id}>
                <Tile dark className="aspect-[4/3]">
                  <img src={`/brand/studies/vantlix-digital-emblem-study-${id}.svg`} alt={`Emblem study: ${name}`} className="h-4/5" />
                </Tile>
                <figcaption className="mt-3">
                  <p className="text-snow">{name}</p>
                  <p className="mt-1 text-sm text-ash">{note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- Lockups × finishes ---------- */}
        <section aria-labelledby="variations" className="mt-24">
          <h2 id="variations" className="eyebrow">
            03 — Final variations
          </h2>
          <div className="mt-8 space-y-16">
            {lockups.map((lockup) => (
              <div key={lockup.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 pt-5">
                  <h3 className="text-2xl font-light tracking-[-0.02em] text-snow">{lockup.name}</h3>
                  <p className="text-sm text-ash">{lockup.use}</p>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {finishes.map((finish) => {
                    const base = `${FILE}-${lockup.id}-${finish.id}`;
                    return (
                      <figure key={finish.id}>
                        <Tile dark={finish.dark} className="min-h-44">
                          <img src={`${base}.svg`} alt={`${lockup.name}, ${finish.name}`} className={lockup.width} />
                        </Tile>
                        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                          <span className="text-platinum">
                            {finish.name} <span className="text-ash">· {finish.note}</span>
                          </span>
                          <span className="flex gap-4">
                            <a className="link-line text-ash hover:text-snow" href={`${base}.svg`} download>
                              SVG
                            </a>
                            <a
                              className="link-line text-ash hover:text-snow"
                              href={`/brand/png/vantlix-digital-${lockup.id}-${finish.id}.png`}
                              download
                            >
                              PNG
                            </a>
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Icons ---------- */}
        <section aria-labelledby="icons" className="mt-24">
          <h2 id="icons" className="eyebrow">
            04 — Icons
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <figure>
              <Tile dark className="min-h-52 gap-6">
                <img src={`${FILE}-avatar.svg`} alt="Social profile icon, dark" className="h-28 w-28 rounded-full" />
                <img src={`${FILE}-avatar-light.svg`} alt="Social profile icon, light" className="h-28 w-28 rounded-full" />
              </Tile>
              <figcaption className="mt-3 text-sm text-ash">
                <span className="text-platinum">Social profile icon.</span> Shown in a circular crop, dark and light.
              </figcaption>
            </figure>
            <figure>
              <Tile dark className="min-h-52 items-end gap-6">
                {[64, 48, 32, 16].map((size) => (
                  <img key={size} src={`${FILE}-favicon.svg`} alt={`Favicon at ${size} pixels`} width={size} height={size} />
                ))}
              </Tile>
              <figcaption className="mt-3 text-sm text-ash">
                <span className="text-platinum">Browser favicon</span> at 64, 48, 32 and 16 pixels.
              </figcaption>
            </figure>
            <figure>
              <Tile dark={false} className="min-h-52 gap-8">
                {[72, 40, 24].map((size) => (
                  <img key={size} src={`${FILE}-emblem-black.svg`} alt={`Emblem at ${size} pixels`} width={size} height={size} />
                ))}
              </Tile>
              <figcaption className="mt-3 text-sm text-ash">
                <span className="text-platinum">Emblem at small sizes.</span> Minimum size 16 pixels.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Color and type ---------- */}
        <section aria-labelledby="color" className="mt-24 grid gap-14 lg:grid-cols-2">
          <div>
            <h2 id="color" className="eyebrow">
              05 — Color
            </h2>
            <ul className="mt-8 grid grid-cols-5 gap-2">
              {palette.map(([name, hex]) => (
                <li key={name}>
                  <div className="aspect-square rounded-lg border border-white/10" style={{ backgroundColor: hex }} />
                  <p className="mt-2 text-xs text-platinum">{name}</p>
                  <p className="font-mono text-[0.625rem] text-ash">{hex}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 h-14 rounded-lg" style={{ backgroundImage: "var(--metal)" }} />
            <p className="mt-2 text-sm text-ash">
              Metallic silver is a gradient. It is reserved for the logo, one accent word per headline and the main button.
            </p>
          </div>
          <div>
            <h2 className="eyebrow">06 — Typography</h2>
            <p className="mt-8 text-5xl font-light tracking-[-0.03em] text-snow">Geist Light</p>
            <p className="mt-1 text-sm text-ash">Headlines and text</p>
            <p className="accent mt-6 text-5xl">Instrument Serif Italic</p>
            <p className="mt-1 text-sm text-ash">One accent word or phrase per headline</p>
            <p className="eyebrow mt-7 text-base">Geist Mono · labels</p>
            <p className="mt-1 text-sm text-ash">Small labels and numbers</p>
          </div>
        </section>

        <p className="mt-24 max-w-2xl border-t border-white/10 pt-6 text-sm leading-relaxed text-ash">
          Clear space: keep an area the height of the letter V free around the logo. Do not stretch, rotate, outline or recolor
          parts of it. Full guidelines are in <code className="font-mono text-platinum">docs/BRAND.md</code>. The editable source
          is <code className="font-mono text-platinum">scripts/generate-brand.mjs</code>.
        </p>
      </div>
    </div>
  );
}
