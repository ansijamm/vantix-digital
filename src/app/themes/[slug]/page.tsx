import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatPrice, themePricing } from "@/content/pricing";
import { availableThemes, getTheme, themes } from "@/content/themes";
import { site } from "@/content/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DemoFrame } from "@/components/themes/DemoFrame";
import { ThemeDemo } from "@/components/themes/ThemeDemo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return themes.map((theme) => ({ slug: theme.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme) return {};
  return {
    title: `${theme.name} website theme`,
    description: theme.summary,
    alternates: { canonical: `/themes/${theme.id}` },
    openGraph: { title: `${theme.name} — ${site.name}`, description: theme.summary, url: `/themes/${theme.id}` },
    robots: theme.status === "archived" ? { index: false, follow: true } : undefined,
  };
}

export default async function ThemePage({ params }: Props) {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme) notFound();

  const pricing = themePricing[theme.id];
  const others = availableThemes().filter((item) => item.id !== theme.id);
  const archived = theme.status === "archived";

  return (
    <article className="relative pb-24 pt-[calc(var(--header-h)+3.5rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <TransitionLink href="/themes" className="eyebrow link-line inline-flex items-center gap-3 hover:text-snow">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M14 5H2M5.5 1.25 1.75 5 5.5 8.75" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          All themes
        </TransitionLink>

        <header className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className={`eyebrow intro-fade ${theme.seasonal ? "!text-[#e6c98a]" : ""}`}>
              {theme.seasonal ? theme.seasonal.label : `${theme.tier} theme`}
            </p>
            <h1 className="mt-5 text-[clamp(2.6rem,7.5vw,6rem)] font-light leading-[0.98] tracking-[-0.04em] text-snow">
              <span className="intro-line">
                <span>{theme.name}</span>
              </span>
            </h1>
            <p className="intro-fade mt-6 max-w-xl text-lg leading-relaxed text-ash">{theme.summary}</p>
            {theme.seasonal && <p className="intro-fade mt-3 text-sm text-[#e6c98a]">{theme.seasonal.note}</p>}
          </div>

          <div className="intro-fade rounded-2xl border border-white/10 bg-charcoal/70 p-7 lg:col-span-4 lg:col-start-9">
            {archived ? (
              <p className="leading-relaxed text-platinum">This seasonal edition has ended. The other themes are available all year.</p>
            ) : (
              <>
                <p className="text-sm text-ash">From</p>
                <p className="text-5xl font-light tracking-[-0.03em] text-snow">{formatPrice(pricing.from)}</p>
                <dl className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
                  {[
                    ["Pages included", String(pricing.pagesIncluded)],
                    ["Extra pages", `${formatPrice(pricing.extraPage)} each`],
                    ["Rounds of changes", String(pricing.revisionRounds)],
                    ["Typical delivery", pricing.delivery],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-ash">{label}</dt>
                      <dd className="text-right text-platinum">{value}</dd>
                    </div>
                  ))}
                </dl>
                <ButtonLink href={`${site.cta.href}?theme=${theme.id}`} className="mt-7 w-full">
                  {site.cta.label}
                </ButtonLink>
                <ButtonLink href={`${site.ask.href}?about=${theme.id}`} variant="ghost" arrow={false} className="mt-3 w-full">
                  {site.ask.label}
                </ButtonLink>
              </>
            )}
          </div>
        </header>

        <section aria-labelledby="try-title" className="mt-16 md:mt-20">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="try-title" className="eyebrow">
              Try the live example
            </h2>
            <p className="text-sm text-ash">
              Scroll, click and switch between desktop and phone.
              {!archived && (
                <>
                  {" "}
                  <TransitionLink href={`/themes/${theme.id}/live`} className="link-line text-platinum hover:text-snow">
                    Open it full screen
                  </TransitionLink>
                </>
              )}
            </p>
          </div>
          <DemoFrame address={theme.demoAddress}>
            <ThemeDemo id={theme.id} />
          </DemoFrame>
        </section>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <h2 className="eyebrow">What the starting price covers</h2>
            <ul className="mt-6">
              {theme.includes.map((item) => (
                <li key={item} className="flex gap-4 border-t border-white/[0.12] py-4 text-lg text-platinum last:border-b">
                  <svg className="mt-2 shrink-0" width="14" height="11" viewBox="0 0 14 11" fill="none" aria-hidden="true">
                    <path d="m1 5.5 4 4L13 1.5" stroke="#c7c9ce" strokeWidth="1.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-9" delay={0.08}>
            <h2 className="eyebrow">A good fit for</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {theme.bestFor.map((item) => (
                <li key={item} className="rounded-full border border-white/[0.14] px-4 py-2 text-sm text-platinum">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-ash">
              The example uses sample content. Your name, words, photographs and colors replace everything in it. The price shown
              is a starting point; your own total is confirmed in a written quote before anything is paid.
            </p>
          </Reveal>
        </div>

        <nav aria-label="Other themes" className="mt-20 border-t border-white/[0.12] pt-10">
          <p className="eyebrow">The other themes</p>
          <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {others.map((item) => (
              <li key={item.id}>
                <TransitionLink href={`/themes/${item.id}`} className="link-line text-2xl font-light tracking-[-0.02em] text-snow">
                  {item.name}
                </TransitionLink>
                <span className="ml-3 text-sm text-ash">from {formatPrice(themePricing[item.id].from)}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
