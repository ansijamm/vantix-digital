import type { Metadata } from "next";
import { contact } from "@/content/home";
import { site } from "@/content/site";
import { getTheme } from "@/content/themes";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { TransitionLink } from "@/components/layout/TransitionLink";

export const metadata: Metadata = {
  title: "Ask a question",
  description:
    "Ask Vantix Digital about prices, timing or what a theme includes. Send your question through the form and we reply within one business day.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ about?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { about } = await searchParams;
  // Only a theme that really exists is accepted, so nothing typed into the address ends up on the page.
  const theme = typeof about === "string" ? getTheme(about) : undefined;

  return (
    <div className="relative pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow intro-fade">Ask a question</p>
          <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.75rem)] font-light leading-[1.02] tracking-[-0.035em] text-snow">
            <span className="intro-line">
              <span>
                Ask us <em className="accent">anything.</em>
              </span>
            </span>
          </h1>
          <p className="intro-fade mt-6 max-w-md text-lg leading-relaxed text-ash">{contact.lead}</p>
          {theme && (
            <p className="intro-fade mt-5 max-w-md rounded-xl border border-white/10 bg-charcoal/60 px-5 py-4 text-sm leading-relaxed text-platinum">
              You are asking about the <span className="text-snow">{theme.name}</span> theme.
            </p>
          )}

          <div className="intro-fade mt-12 border-b border-white/[0.12]">
            <ContactDetails />
          </div>

          <p className="intro-fade mt-8 text-sm leading-relaxed text-ash">
            Already know what you want?{" "}
            <TransitionLink href={theme ? `${site.cta.href}?theme=${theme.id}` : site.cta.href} className="link-line text-platinum hover:text-snow">
              {site.cta.label}
            </TransitionLink>{" "}
            and see the price as you choose.
          </p>
        </div>

        <div className="intro-fade lg:col-span-6 lg:col-start-7">
          <InquiryForm about={theme?.name} />
        </div>
      </div>
    </div>
  );
}
