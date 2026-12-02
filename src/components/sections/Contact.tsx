import { contact } from "@/content/home";
import { site } from "@/content/site";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { Reveal } from "@/components/ui/Reveal";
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
            <SectionLabel index="06" label="Contact" />
          </Reveal>
          <Reveal>
            <h2 id="contact-title" className="h-section mt-7">
              Tell us about your <em className="accent">project.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">{contact.lead}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-12 border-t border-white/[0.12] pt-6">
              <p className="eyebrow">Prefer email?</p>
              <a
                href={`mailto:${site.email}`}
                className="link-line mt-3 inline-block break-all text-xl font-light text-snow md:text-2xl"
              >
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
