/**
 * The website themes sold in the Vantlix Digital store.
 *
 * THERE ARE EXACTLY FOUR. Do not add a fifth without the owners' approval.
 * Prices are NOT stored here. They live in src/content/pricing.ts so that one
 * file controls every price shown on the site.
 */

export type ThemeId = "essential-studio" | "modern-professional" | "luxury-signature" | "christmas-limited-edition";

export type Theme = {
  id: ThemeId;
  name: string;
  /** Position in the range. */
  tier: "Accessible" | "Mid-range" | "Premium" | "Seasonal";
  tagline: string;
  summary: string;
  bestFor: string[];
  /** What the starting price covers. */
  includes: string[];
  /** Rows of the comparison table. */
  compare: { design: string; motion: string; functionality: string };
  /** Address shown in the preview frame. Decorative. */
  demoAddress: string;
  /** Seasonal themes are presented apart from the regular range. */
  seasonal?: { label: string; note: string };
  /**
   * "available" shows the theme in the store and the builder.
   * "archived" removes it from both and shows an "ended" notice on its page.
   * To retire the Christmas theme after the season, change its status to "archived".
   */
  status: "available" | "archived";
};

export const themes: Theme[] = [
  {
    id: "essential-studio",
    name: "Essential Studio",
    tier: "Accessible",
    tagline: "A clean, professional website without the big-project price.",
    summary:
      "A warm, uncluttered design for small businesses and personal brands. Everything a visitor needs, clearly laid out, on a site that loads quickly and looks right on a phone.",
    bestFor: ["Local businesses", "Personal brands", "A first website"],
    includes: [
      "Design adapted to your name, colors and content",
      "Mobile, tablet and desktop layouts",
      "Contact form that reaches your inbox",
      "Search engine basics and fast loading",
      "Launch on your own domain",
    ],
    compare: { design: "Theme styled to your brand", motion: "Gentle hover and scroll effects", functionality: "Contact form" },
    demoAddress: "essential-studio.example",
    status: "available",
  },
  {
    id: "modern-professional",
    name: "Modern Professional",
    tier: "Mid-range",
    tagline: "Stronger branding, sharper layouts and interactions that feel considered.",
    summary:
      "A bolder, more customized design for businesses that want to stand apart. Layouts are tailored page by page, with interactive sections and room for extra features.",
    bestFor: ["Growing businesses", "Studios and consultancies", "Service companies"],
    includes: [
      "Layouts tailored to each page",
      "Interactive sections and polished transitions",
      "Brand colors, type and tone applied throughout",
      "Contact form and one integration of your choice",
      "Content you can update yourself",
    ],
    compare: { design: "Customized page by page", motion: "Interactive sections and transitions", functionality: "Contact form, CMS, one integration" },
    demoAddress: "modern-professional.example",
    status: "available",
  },
  {
    id: "luxury-signature",
    name: "Luxury Signature",
    tier: "Premium",
    tagline: "A highly customized experience with a visual identity of its own.",
    summary:
      "Our most crafted work. Editorial layouts, sophisticated animation and fine detail on every screen, designed around your brand from the first sketch.",
    bestFor: ["Premium brands", "Hospitality and interiors", "Businesses where image is the product"],
    includes: [
      "Art direction and a distinctive visual identity for the site",
      "Advanced animation and scroll-driven storytelling",
      "Custom interactions designed for your content",
      "Content management and integrations",
      "Priority support through launch",
    ],
    compare: { design: "Fully custom art direction", motion: "Advanced animation, optional 3D", functionality: "CMS and integrations included" },
    demoAddress: "luxury-signature.example",
    status: "available",
  },
  {
    id: "christmas-limited-edition",
    name: "Christmas Limited Edition",
    tier: "Seasonal",
    tagline: "An elegant seasonal design for the holiday period.",
    summary:
      "A special collection: deep evergreen and gold, warm festive lighting and refined seasonal animation. Made for holiday campaigns, gift collections and seasonal landing pages.",
    bestFor: ["Holiday campaigns", "Gift collections", "Seasonal landing pages"],
    includes: [
      "Festive design with lighting and snowfall effects",
      "A campaign page or a seasonal look for your site",
      "Mobile, tablet and desktop layouts",
      "Contact or order inquiry form",
      "Can be switched back after the season",
    ],
    compare: { design: "Seasonal design styled to your brand", motion: "Festive lighting and snowfall", functionality: "Contact or order inquiry form" },
    demoAddress: "christmas-limited-edition.example",
    seasonal: { label: "Limited seasonal edition", note: "Offered for the holiday season only." },
    status: "available",
  },
];

export const availableThemes = (): Theme[] => themes.filter((theme) => theme.status === "available");
export const regularThemes = (): Theme[] => availableThemes().filter((theme) => !theme.seasonal);
export const seasonalThemes = (): Theme[] => availableThemes().filter((theme) => theme.seasonal);
export const getTheme = (id: string): Theme | undefined => themes.find((theme) => theme.id === id);
