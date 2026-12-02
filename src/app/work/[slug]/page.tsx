import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ConceptArt } from "@/components/work/ConceptArt";

type Props = { params: Promise<{ slug: string }> };

// Every project page is built ahead of time. Unknown addresses return "not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title}: ${project.category}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${title} — ${site.name}`, description: project.summary, url: `/work/${project.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="relative pb-24 pt-[calc(var(--header-h)+3.5rem)] md:pb-36 md:pt-[calc(var(--header-h)+6rem)]">
      <div className="hero-light" aria-hidden="true" />

      <div className="shell">
        <TransitionLink href="/#work" className="eyebrow link-line inline-flex items-center gap-3 hover:text-snow">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M14 5H2M5.5 1.25 1.75 5 5.5 8.75" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          All work
        </TransitionLink>

        <header className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            {project.concept && <p className="eyebrow intro-fade">Demonstration concept</p>}
            <h1 className="mt-5 text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] tracking-[-0.045em] text-snow">
              <span className="intro-line">
                <span>{project.title}</span>
              </span>
            </h1>
            <p className="intro-fade mt-6 max-w-xl text-lg leading-relaxed text-ash">{project.summary}</p>
          </div>

          <dl className="intro-fade grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[0.12] pt-6 md:col-span-4 md:grid-cols-1">
            <div>
              <dt className="eyebrow">Type</dt>
              <dd className="mt-2 text-platinum">{project.category}</dd>
            </div>
            <div>
              <dt className="eyebrow">Scope</dt>
              <dd className="mt-2 text-platinum">{project.scope.join(", ")}</dd>
            </div>
          </dl>
        </header>

        <Reveal className="mt-14 md:mt-20">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
            <ConceptArt project={project} />
          </div>
        </Reveal>

        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <h2 className="eyebrow">The brief</h2>
          </Reveal>
          <Reveal className="md:col-span-8">
            <p className="text-[clamp(1.35rem,2.4vw,2rem)] font-light leading-[1.3] tracking-[-0.02em] text-snow">{project.brief}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <h2 className="eyebrow">The approach</h2>
          </Reveal>
          <ol className="md:col-span-8">
            {project.approach.map((item, position) => (
              <li key={item}>
                <Reveal delay={position * 0.06}>
                  <div className="flex gap-6 border-t border-white/[0.12] py-6">
                    <span className="font-mono text-xs leading-7 text-smoke">{String(position + 1).padStart(2, "0")}</span>
                    <p className="text-lg leading-relaxed text-platinum">{item}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {project.concept && (
          <Reveal className="mt-16 md:mt-20">
            <p className="max-w-3xl rounded-2xl border border-white/[0.1] bg-charcoal/60 px-6 py-5 text-[0.9375rem] leading-relaxed text-ash">
              {project.title} is a fictional brand. This page is a demonstration concept created by {site.name} to show how we
              approach a project of this kind. It is not client work.
            </p>
          </Reveal>
        )}

        <div className="mt-20 grid gap-8 border-t border-white/[0.12] pt-12 md:mt-28 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Next</p>
            <TransitionLink
              href={`/work/${next.slug}`}
              className="group mt-4 inline-flex items-baseline gap-4 text-[clamp(2rem,5vw,3.75rem)] font-light leading-none tracking-[-0.035em] text-snow"
            >
              <span className="link-line">{next.title}</span>
              <svg
                className="transition-transform duration-500 ease-expo group-hover:translate-x-2"
                width="28"
                height="20"
                viewBox="0 0 14 10"
                fill="none"
                aria-hidden="true"
              >
                <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="0.9" />
              </svg>
            </TransitionLink>
            <p className="mt-3 text-ash">{next.category}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-self-end">
            <ButtonLink href={site.cta.href}>{site.cta.label}</ButtonLink>
            <ButtonLink href={site.ask.href} variant="ghost" arrow={false}>
              {site.ask.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
