import { contact } from "@/content/home";
import { site } from "@/content/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { Reveal, RevealMask } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeader";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_85%_10%,rgba(196,200,208,0.1),transparent_70%)]"
      />
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="09" label="Ask a question" />
          </Reveal>
          <RevealMask className="mt-7">
            <h2 id="contact-title" className="h-section">
              Have a question? <em className="accent">Ask us.</em>
            </h2>
          </RevealMask>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">{contact.lead}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-12 border-b border-white/[0.12]">
              <ContactDetails />
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-8 text-sm leading-relaxed text-ash">
              Already know what you want?{" "}
              <TransitionLink href={site.cta.href} className="link-line text-platinum hover:text-snow">
                {site.cta.label}
              </TransitionLink>{" "}
              and see the price as you choose.
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
