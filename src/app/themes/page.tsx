import type { Metadata } from "next";
import { formatPrice, paymentTerms, themePricing } from "@/content/pricing";
import { site } from "@/content/site";
import { availableThemes, regularThemes, seasonalThemes } from "@/content/themes";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ThemeCard } from "@/components/themes/ThemeCard";

export const metadata: Metadata = {
  title: "Website themes and prices",
  description:
    "Four website themes from Vantix Digital: Essential Studio, Modern Professional, Luxury Signature and the Christmas Limited Edition. Try each one and see starting prices.",
  alternates: { canonical: "/themes" },
};

export default function ThemesPage() {
  const all = availableThemes();
  const regular = regularThemes();
  const seasonal = seasonalThemes();

  const rows: { label: string; value: (id: (typeof all)[number]) => string }[] = [
    { label: "Starting price", value: (theme) => formatPrice(themePricing[theme.id].from) },
    {
      label: "Pages included",
      value: (theme) => `${themePricing[theme.id].pagesIncluded}, then ${formatPrice(themePricing[theme.id].extraPage)} each`,
    },
    { label: "Design", value: (theme) => theme.compare.design },
    { label: "Motion", value: (theme) => theme.compare.motion },
    { label: "Functionality", value: (theme) => theme.compare.functionality },
    { label: "Rounds of changes", value: (theme) => String(themePricing[theme.id].revisionRounds) },
    { label: "Typical delivery", value: (theme) => themePricing[theme.id].delivery },
    { label: "Best for", value: (theme) => theme.bestFor.join(", ") },
  ];

  return (
    <div className="relative pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow intro-fade">The store</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.5rem,6.4vw,5rem)] font-light leading-[1.02] tracking-[-0.035em] text-snow">
          <span className="intro-line">
            <span>
              Four themes, <em className="accent">ready to try.</em>
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-ash">
          Open any theme to use a live example, see what the starting price covers and begin your project from it.
        </p>

        <ul className="mt-16 grid gap-5 lg:grid-cols-3">
          {regular.map((theme, index) => (
            <li key={theme.id}>
              <Reveal delay={index * 0.07} className="h-full">
                <ThemeCard theme={theme} />
              </Reveal>
            </li>
          ))}
        </ul>

        {seasonal.length > 0 && (
          <section aria-labelledby="seasonal-title" className="mt-20">
            <h2 id="seasonal-title" className="eyebrow !text-[#e6c98a]">
              Special collection
            </h2>
            <div className="mt-6 space-y-5">
              {seasonal.map((theme) => (
                <Reveal key={theme.id}>
                  <ThemeCard theme={theme} wide />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="compare-title" className="mt-24">
          <h2 id="compare-title" className="h-section">
            Compare the <em className="accent">four.</em>
          </h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10" tabIndex={0} role="region" aria-label="Theme comparison table">
            <table className="w-full min-w-[52rem] border-collapse text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-white/10 bg-charcoal/70">
                  <th scope="col" className="w-44 px-5 py-5 font-normal text-ash">
                    <span className="sr-only">Feature</span>
                  </th>
                  {all.map((theme) => (
                    <th key={theme.id} scope="col" className="px-5 py-5 align-top font-normal">
                      <span className={`eyebrow block ${theme.seasonal ? "!text-[#e6c98a]" : ""}`}>{theme.tier}</span>
                      <span className="mt-2 block text-lg text-snow">{theme.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-white/[0.07] last:border-b-0">
                    <th scope="row" className="px-5 py-4 align-top font-normal text-ash">
                      {row.label}
                    </th>
                    {all.map((theme) => (
                      <td key={theme.id} className={`px-5 py-4 align-top ${row.label === "Starting price" ? "text-xl font-light text-snow" : "text-platinum"}`}>
                        {row.value(theme)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ash">
            Prices are starting points in US dollars. Your own total depends on the pages and features you choose, and is confirmed
            in a written quote before anything is paid. Projects begin with a {paymentTerms.depositPercent}% deposit; larger projects
            are paid in stages.
          </p>
        </section>

        <div className="mt-16 flex flex-wrap items-center gap-4">
          <ButtonLink href={site.cta.href}>{site.cta.label}</ButtonLink>
          <ButtonLink href={site.ask.href} variant="ghost" arrow={false}>
            {site.ask.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
