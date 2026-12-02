import type { Metadata } from "next";
import { site } from "@/content/site";
import { getTheme, type ThemeId } from "@/content/themes";
import { ProjectBuilder } from "@/components/builder/ProjectBuilder";
import { TransitionLink } from "@/components/layout/TransitionLink";

export const metadata: Metadata = {
  title: "Place an order",
  description:
    "Place an order with Vantix Digital: choose a theme, pick the pages and features you need and see an estimated price as you go. We reply with a confirmed quote.",
  alternates: { canonical: "/start" },
};

type Props = { searchParams: Promise<{ theme?: string | string[] }> };

export default async function StartPage({ searchParams }: Props) {
  const { theme } = await searchParams;
  const requested = typeof theme === "string" ? getTheme(theme) : undefined;
  const initialTheme: ThemeId | undefined = requested?.status === "available" ? requested.id : undefined;

  return (
    <div className="relative pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow intro-fade">Place an order</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] font-light leading-[1.02] tracking-[-0.035em] text-snow">
          <span className="intro-line">
            <span>
              Order your website, <em className="accent">see the price.</em>
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-ash">
          Six short steps: package, theme, options, your description and references, then your contact details. The estimate
          updates as you choose. Nothing is charged here; we reply with questions or a confirmed quote.
        </p>
        <p className="intro-fade mt-4 text-sm text-ash">
          Not ready to order?{" "}
          <TransitionLink href={site.ask.href} className="link-line text-platinum hover:text-snow">
            {site.ask.label}
          </TransitionLink>{" "}
          first.
        </p>

        <div className="mt-14">
          <ProjectBuilder initialTheme={initialTheme} />
        </div>
      </div>
    </div>
  );
}
