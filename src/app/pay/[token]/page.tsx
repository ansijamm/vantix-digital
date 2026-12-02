import type { Metadata } from "next";
import { formatPrice } from "@/content/pricing";
import { site } from "@/content/site";
import { paymentSettings, readPayToken } from "@/lib/payments";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Secure payment", robots: { index: false, follow: false } };

type Props = { params: Promise<{ token: string }> };

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="relative flex min-h-svh items-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow">Payment</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-light leading-[1.04] tracking-[-0.03em] text-snow">{title}</h1>
        <div className="mt-8 max-w-xl">{children}</div>
      </div>
    </section>
  );
}

export default async function PayPage({ params }: Props) {
  const { token } = await params;
  const settings = paymentSettings();
  const request = readPayToken(decodeURIComponent(token), settings.linkSecret);

  if (!request) {
    return (
      <Shell title="This payment link is not valid.">
        <p className="text-lg leading-relaxed text-ash">
          It may have expired or been copied incompletely. Please ask us for a new one at{" "}
          <a className="link-line text-platinum" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          . Nothing has been charged.
        </p>
      </Shell>
    );
  }

  const ready = settings.mode === "test" || settings.mode === "live";

  return (
    <Shell title={request.label}>
      <dl className="rounded-2xl border border-white/10 bg-charcoal/70 p-7">
        <div className="flex items-baseline justify-between gap-6">
          <dt className="text-ash">Amount due</dt>
          <dd className="text-4xl font-light tracking-[-0.02em] text-snow">{formatPrice(request.amount / 100)}</dd>
        </div>
        <div className="mt-4 flex justify-between gap-6 border-t border-white/10 pt-4 text-sm">
          <dt className="text-ash">Project reference</dt>
          <dd className="font-mono text-platinum">{request.ref}</dd>
        </div>
      </dl>

      {settings.mode === "test" && (
        <p className="mt-5 rounded-lg border border-[#e5c07b]/40 bg-[#e5c07b]/[0.06] px-4 py-3 text-sm text-[#ecd9a8]">
          Test mode. No real money moves. Use a Stripe test card.
        </p>
      )}

      {ready ? (
        <form action="/api/checkout" method="post" className="mt-7">
          <input type="hidden" name="token" value={decodeURIComponent(token)} />
          <Button type="submit">Continue to secure checkout</Button>
          <p className="mt-5 text-sm leading-relaxed text-ash">
            You will be taken to a checkout page run by Stripe. Your card details are entered there and are never seen or stored
            by {site.name}.
          </p>
        </form>
      ) : (
        <p className="mt-7 text-lg leading-relaxed text-ash">
          Online payment is not switched on yet. Please contact us at{" "}
          <a className="link-line text-platinum" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          to arrange payment. Nothing has been charged.
        </p>
      )}
    </Shell>
  );
}
