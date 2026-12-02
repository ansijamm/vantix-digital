import type { ReactNode } from "react";
import { Reveal, RevealMask } from "./Reveal";

/** Small numbered label, for example "02 — Services". */
export function SectionLabel({ index, label, className = "" }: { index: string; label: string; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="text-smoke">{index}</span>
      <span className="h-px w-8 bg-white/20" aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}

type Props = {
  /** Two-digit section number, for example "02". */
  index: string;
  label: string;
  /** id placed on the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  title: ReactNode;
  intro?: string;
};

/** Numbered label on the left, large headline and optional intro on the right. */
export function SectionHeader({ index, label, id, title, intro }: Props) {
  return (
    <div className="grid gap-7 md:grid-cols-12 md:gap-10">
      <Reveal className="md:col-span-3">
        <SectionLabel index={index} label={label} className="md:pt-4" />
      </Reveal>
      <div className="md:col-span-9">
        <RevealMask>
          <h2 id={id} className="h-section max-w-4xl">
            {title}
          </h2>
        </RevealMask>
        {intro && (
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
