import { testimonials } from "@/content/testimonials";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * Genuine client testimonials. Renders nothing while src/content/testimonials.ts
 * is empty, so the section only appears once there is something real to show.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="clients" aria-labelledby="clients-title" className="section-pad relative">
      <div className="shell">
        <SectionHeader
          index="—"
          label="Clients"
          id="clients-title"
          title={
            <>
              In our clients&rsquo; <em className="accent">words.</em>
            </>
          }
        />
        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <li key={`${item.name}-${index}`}>
              <Reveal delay={index * 0.08} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-charcoal/60 p-8 md:p-10">
                  <blockquote className="text-xl font-light leading-relaxed tracking-[-0.01em] text-snow md:text-2xl">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto pt-8 text-sm text-ash">
                    <span className="text-platinum">{item.name}</span>, {item.business}
                    {item.project && (
                      <>
                        {" · "}
                        <TransitionLink href={`/work/${item.project}`} className="link-line hover:text-snow">
                          See the project
                        </TransitionLink>
                      </>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
