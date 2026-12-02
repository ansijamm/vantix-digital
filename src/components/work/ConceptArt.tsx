import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";

/**
 * Artwork for a portfolio entry.
 *
 * - If the project has an `image`, that screenshot is shown.
 * - Otherwise an original illustration is drawn in code from the project's
 *   `art` settings (style, accent color, background color).
 */

const serif: CSSProperties = { fontFamily: "var(--font-serif)" };
const sans: CSSProperties = { fontFamily: "var(--font-sans)" };
const mono: CSSProperties = { fontFamily: "var(--font-mono)" };

export function ConceptArt({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={project.image}
          alt={`${project.title}: ${project.category}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const { style, accent, background } = project.art;
  const id = `art-${project.slug}`;
  const label = project.category.toUpperCase();

  return (
    <svg
      viewBox="0 0 800 600"
      className="block h-auto w-full"
      role="img"
      aria-label={`Illustration for the ${project.title} concept`}
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.74" cy="0.42" r="0.72">
          <stop offset="0" stopColor={accent} stopOpacity="0.3" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} />
          <stop offset="1" stopColor={accent} stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill={background} />
      <rect width="800" height="600" fill={`url(#${id}-glow)`} />

      {/* Browser-style top bar */}
      <g>
        <rect x="560" y="29" width="44" height="6" rx="3" fill="#fff" fillOpacity="0.16" />
        <rect x="622" y="29" width="44" height="6" rx="3" fill="#fff" fillOpacity="0.16" />
        <rect x="684" y="21" width="80" height="22" rx="11" fill="none" stroke="#fff" strokeOpacity="0.28" />
        <line x1="0" y1="64" x2="800" y2="64" stroke="#fff" strokeOpacity="0.07" />
      </g>

      {style === "rings" && (
        <g>
          <circle cx="592" cy="300" r="132" fill="none" stroke={`url(#${id}-line)`} strokeWidth="5" />
          <circle cx="668" cy="362" r="92" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="2.5" />
          <path d="M592 142 610 162 592 188 574 162Z" fill="#fff" />
          <path d="M574 162h36" stroke={background} strokeWidth="1.5" />
          <text x="62" y="322" fontSize="104" fill="#f5f5f6" style={{ ...serif, fontStyle: "italic" }}>
            {project.title}
          </text>
          <text x="66" y="364" fontSize="13" letterSpacing="5" fill={accent} style={mono}>
            {label}
          </text>
          {[64, 214, 364].map((x) => (
            <g key={x}>
              <rect x={x} y="446" width="132" height="96" rx="10" fill="#fff" fillOpacity="0.04" stroke="#fff" strokeOpacity="0.1" />
              <circle cx={x + 66} cy="486" r="20" fill="none" stroke={accent} strokeWidth="2" />
              <rect x={x + 36} y="520" width="60" height="5" rx="2.5" fill="#fff" fillOpacity="0.2" />
            </g>
          ))}
        </g>
      )}

      {style === "planes" && (
        <g>
          {[100, 200, 300, 400, 500, 600, 700].map((x) => (
            <line key={x} x1={x} y1="64" x2={x} y2="600" stroke="#fff" strokeOpacity="0.04" />
          ))}
          {[0, 1, 2, 3, 4].map((level) => (
            <path
              key={level}
              d={`M452 ${470 - level * 62} 612 ${410 - level * 62} 752 ${470 - level * 62} 592 ${530 - level * 62}Z`}
              fill={accent}
              fillOpacity={0.08 + level * 0.09}
              stroke="#fff"
              strokeOpacity={0.25 + level * 0.12}
              strokeWidth="1.2"
            />
          ))}
          <text x="62" y="318" fontSize="62" fontWeight="300" letterSpacing="15" fill="#f5f5f6" style={sans}>
            {project.title.toUpperCase()}
          </text>
          <text x="66" y="360" fontSize="13" letterSpacing="5" fill={accent} style={mono}>
            {label}
          </text>
          <line x1="64" y1="404" x2="330" y2="404" stroke="#fff" strokeOpacity="0.2" />
          <rect x="64" y="430" width="180" height="6" rx="3" fill="#fff" fillOpacity="0.18" />
          <rect x="64" y="448" width="120" height="6" rx="3" fill="#fff" fillOpacity="0.1" />
        </g>
      )}

      {style === "arcs" && (
        <g>
          {[130, 200, 270, 340, 410].map((radius, index) => (
            <circle
              key={radius}
              cx="620"
              cy="600"
              r={radius}
              fill="none"
              stroke={accent}
              strokeOpacity={0.75 - index * 0.14}
              strokeWidth="2"
            />
          ))}
          <circle cx="620" cy="250" r="36" fill={`url(#${id}-line)`} />
          <text x="62" y="318" fontSize="104" fill="#f5f5f6" style={serif}>
            {project.title}
          </text>
          <text x="66" y="360" fontSize="13" letterSpacing="5" fill={accent} style={mono}>
            {label}
          </text>
          <rect x="64" y="404" width="176" height="46" rx="23" fill={accent} />
          <text x="152" y="433" fontSize="15" fontWeight="500" textAnchor="middle" fill={background} style={sans}>
            Book a visit
          </text>
          <rect x="258" y="404" width="46" height="46" rx="23" fill="none" stroke="#fff" strokeOpacity="0.25" />
          <path d="M275 427h12m-4-5 5 5-5 5" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
        </g>
      )}

      {style === "orbit" && (
        <g>
          <clipPath id={`${id}-sun`}>
            <circle cx="596" cy="312" r="158" />
          </clipPath>
          <circle cx="596" cy="312" r="158" fill={`url(#${id}-fill)`} />
          <g clipPath={`url(#${id}-sun)`}>
            {[330, 362, 396, 432].map((y, index) => (
              <rect key={y} x="420" y={y} width="360" height={6 + index * 4} fill={background} />
            ))}
          </g>
          <rect x="522" y="300" width="148" height="206" rx="12" fill="#14110f" stroke="#fff" strokeOpacity="0.16" />
          <circle cx="596" cy="388" r="34" fill="none" stroke={accent} strokeWidth="2" />
          <rect x="566" y="446" width="60" height="5" rx="2.5" fill="#fff" fillOpacity="0.22" />
          <rect x="576" y="460" width="40" height="5" rx="2.5" fill="#fff" fillOpacity="0.12" />
          <text x="60" y="330" fontSize="128" fontWeight="600" letterSpacing="-5" fill="#f5f5f6" style={sans}>
            {project.title}
          </text>
          <text x="66" y="372" fontSize="13" letterSpacing="5" fill={accent} style={mono}>
            {label}
          </text>
        </g>
      )}
    </svg>
  );
}
