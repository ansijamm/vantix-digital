import type { Metadata } from "next";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

/**
 * Where Stripe returns the customer after checkout.
 * This page deliberately does not say "payment confirmed": only Stripe's signed
 * message to the server confirms a payment, never the customer's browser.
 */
export default function PayThanksPage() {
  return (
    <section className="relative flex min-h-svh items-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow">Payment</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-light leading-[1.04] tracking-[-0.03em] text-snow">
          Thank you. Your payment is being <em className="accent">processed.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ash">
          Stripe will email your receipt, and we will confirm by email once the payment has reached us. If anything looks wrong,
          write to{" "}
          <a className="link-line text-platinum" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <ButtonLink href="/" className="mt-10">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
