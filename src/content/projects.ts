/**
 * Portfolio entries shown in the Work section and on /work/[slug].
 *
 * IMPORTANT: the four entries below are DEMONSTRATION CONCEPTS. The brands are
 * fictional and were invented by Vantlix Digital to show its approach. Replace
 * them with real projects as they are completed (see docs/MAINTENANCE.md) and
 * set `concept: false` for real client work.
 */

export type ProjectArt = "rings" | "planes" | "arcs" | "orbit";

export type Project = {
  /** Used in the address: /work/<slug>. Lowercase letters and hyphens only. */
  slug: string;
  title: string;
  category: string;
  summary: string;
  brief: string;
  approach: string[];
  scope: string[];
  /** true = demonstration concept, labelled as such everywhere it appears. */
  concept: boolean;
  /** Generated artwork. Swap for a real screenshot with `image` once you have one. */
  art: { style: ProjectArt; accent: string; background: string };
  /** Optional screenshot in /public/work/, for example "/work/my-project.jpg". Overrides `art`. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "aurelle",
    title: "Aurelle",
    category: "Fine jewelry ecommerce",
    summary: "A storefront concept for a fine jewelry house, built around large product imagery and an unhurried checkout.",
    brief:
      "Luxury products are often sold on cramped, noisy product pages. This concept explores the opposite: a store where each piece has room, the details are easy to find and buying takes three calm steps.",
    approach: [
      "Editorial product pages that give every piece space",
      "A three-step checkout with delivery and returns explained up front",
      "Image loading tuned for shoppers on mobile connections",
    ],
    scope: ["Website Design", "Ecommerce", "Motion direction"],
    concept: true,
    art: { style: "rings", accent: "#cdb78a", background: "#0d0c0a" },
  },
  {
    slug: "stratum",
    title: "Stratum",
    category: "Architecture practice website",
    summary: "A portfolio concept for an architecture practice that lets the buildings lead and keeps the interface out of the way.",
    brief:
      "Architecture sites tend to bury their best work under heavy navigation. This concept uses a strict grid, generous photography and almost no chrome, so a visitor reaches a project in one click.",
    approach: [
      "A strict layout grid borrowed from drawing sheets",
      "Project pages built for full-width photography and plans",
      "Filtering by building type without leaving the page",
    ],
    scope: ["Website Design", "Website Development", "Business Websites"],
    concept: true,
    art: { style: "planes", accent: "#b4bcc6", background: "#0a0b0d" },
  },
  {
    slug: "solace",
    title: "Solace",
    category: "Private clinic website",
    summary: "A clinic website concept that answers a new patient's questions quickly and makes booking the obvious next step.",
    brief:
      "People visiting a clinic website are usually worried and short on time. This concept puts treatments, prices and booking within one tap, in language that is calm and direct.",
    approach: [
      "Plain-language treatment pages with clear next steps",
      "Booking reachable from every screen",
      "Accessible color contrast and large touch targets throughout",
    ],
    scope: ["Website Design", "Business Websites", "Optimization"],
    concept: true,
    art: { style: "arcs", accent: "#a8c3b6", background: "#090c0b" },
  },
  {
    slug: "kiln",
    title: "Kiln",
    category: "Specialty coffee roaster",
    summary: "An online store concept for a coffee roaster, with subscriptions and a product story on every page.",
    brief:
      "Small roasters compete on story and repeat orders. This concept pairs warm, tactile product pages with a subscription flow that takes seconds to set up and is easy to change.",
    approach: [
      "Product pages that tell the origin story alongside the details",
      "A subscription builder with three simple choices",
      "A redesign path that keeps existing product addresses working",
    ],
    scope: ["Website Redesign", "Ecommerce", "Website Development"],
    concept: true,
    art: { style: "orbit", accent: "#cf9069", background: "#0d0a08" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
