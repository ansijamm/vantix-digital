import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 max-w-3xl text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.035em] text-snow">
          This page could not be <em className="accent">found.</em>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">
          The address may be mistyped, or the page may have moved. The home page is a good place to start again.
        </p>
        <ButtonLink href="/" className="mt-10">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
