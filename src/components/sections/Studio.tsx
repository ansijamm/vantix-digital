import Image from "next/image";
import { founders, studio, type Founder } from "@/content/studio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const isDevelopment = process.env.NODE_ENV !== "production";

/** A reminder of what is still missing. Rendered only while developing, never on the live site. */
function NeedsInput({ items }: { items: string[] }) {
  if (!isDevelopment || items.length === 0) return null;
  return (
    <div className="mt-6 rounded-lg border border-dashed border-[#e5c07b]/50 bg-[#e5c07b]/[0.05] px-4 py-3 text-sm text-[#e5c07b]">
      <p className="font-medium">Needs your input (hidden on the live site)</p>
      <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Portrait({ founder }: { founder: Founder }) {
  if (founder.photo) {
    return (
      <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/15">
        <Image src={founder.photo} alt={`Portrait of ${founder.name}`} fill sizes="80px" className="object-cover" />
      </div>
    );
  }
  // No photo supplied: a monogram, not a stock face.
  return (
    <div
      aria-hidden="true"
      className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_25%,#2b2b30,#0a0a0c_70%)]"
    >
      <span className="text-metal text-2xl font-light tracking-[0.04em]">{founder.initials}</span>
    </div>
  );
}

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section-pad relative bg-carbon">
      <div className="shell">
        <SectionHeader
          index="02"
          label="The studio"
          id="studio-title"
          title={
            <>
              A two-person studio. You work with us <em className="accent">directly.</em>
            </>
          }
        />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-9 md:col-start-4">
            <Reveal>
              <p className="max-w-3xl text-lg leading-relaxed text-platinum">{studio.story}</p>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ash">{studio.vision}</p>
              <NeedsInput items={studio.needsInput} />
            </Reveal>

            <ul className="mt-12 grid gap-5 lg:grid-cols-2">
              {founders.map((founder, index) => (
                <li key={founder.id}>
                  <Reveal delay={index * 0.08} className="h-full">
                    <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-charcoal/70 p-7 md:p-9">
                      <div className="flex items-center gap-5">
                        <Portrait founder={founder} />
                        <div>
                          <h3 className="text-2xl font-light tracking-[-0.02em] text-snow">{founder.name}</h3>
                          <p className="eyebrow mt-2">{founder.role}</p>
                        </div>
                      </div>
                      <p className="mt-7 leading-relaxed text-ash">{founder.summary}</p>
                      {founder.responsibilities.length > 0 && (
                        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${founder.name}: responsibilities`}>
                          {founder.responsibilities.map((item) => (
                            <li key={item} className="rounded-full border border-white/[0.12] px-3.5 py-1.5 text-[0.8125rem] text-platinum">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                      <NeedsInput items={founder.needsInput} />
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            <ul className="mt-14 grid gap-10 sm:grid-cols-3">
              {studio.approach.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 0.08}>
                    <div className="border-t border-white/[0.12] pt-6">
                      <h3 className="text-lg font-medium text-snow">{item.title}</h3>
                      <p className="mt-3 leading-relaxed text-ash">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
