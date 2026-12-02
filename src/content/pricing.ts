import type { ThemeId } from "./themes";

/**
 * THE ONE PLACE WHERE PRICES LIVE.
 *
 * Every price on the website (theme cards, comparison table, the project
 * builder, the estimate emailed to you) is read from this file. Change a
 * number here and it changes everywhere. Never type a price anywhere else.
 *
 * STATUS (1 December 2026): the four theme starting prices were chosen by
 * the owner. Add-on prices and payment terms were kept as recommended.
 * How they were worked out, and the market research behind them, is in
 * docs/PRICING.md. Nothing in this file is a confirmed quote.
 */

export const currency = { code: "USD", symbol: "$", locale: "en-US" };

export const formatPrice = (amount: number): string =>
  new Intl.NumberFormat(currency.locale, { style: "currency", currency: currency.code, maximumFractionDigits: 0 }).format(amount);

/* ------------------------------------------------------------------ */
/* Themes                                                              */
/* ------------------------------------------------------------------ */

export type ThemePricing = {
  /** Starting price. */
  from: number;
  /** Pages covered by the starting price. */
  pagesIncluded: number;
  /** Price of each page beyond that. */
  extraPage: number;
  /** Beyond this many pages the project needs a custom quote. */
  maxPages: number;
  /** Rounds of design changes included. */
  revisionRounds: number;
  /** Typical delivery once content is received. Shown as guidance only. */
  delivery: string;
};

export const themePricing: Record<ThemeId, ThemePricing> = {
  "essential-studio": { from: 900,pagesIncluded: 4, extraPage: 150, maxPages: 8, revisionRounds: 2, delivery: "2 to 3 weeks" },
  "modern-professional": { from: 2400,pagesIncluded: 6, extraPage: 250, maxPages: 15, revisionRounds: 2, delivery: "4 to 6 weeks" },
  "luxury-signature": { from: 5500,pagesIncluded: 8, extraPage: 450, maxPages: 20, revisionRounds: 3, delivery: "8 to 12 weeks" },
  "christmas-limited-edition": { from: 750,pagesIncluded: 1, extraPage: 200, maxPages: 4, revisionRounds: 1, delivery: "1 to 2 weeks" },
};

/* ------------------------------------------------------------------ */
/* Website types                                                       */
/* ------------------------------------------------------------------ */

export type WebsiteTypeId = "business" | "portfolio" | "landing" | "store" | "other";

export const websiteTypes: { id: WebsiteTypeId; label: string; description: string }[] = [
  { id: "business", label: "Business website", description: "Several pages that explain what you do and bring in inquiries." },
  { id: "portfolio", label: "Portfolio", description: "A showcase of your work with a way to get in touch." },
  { id: "landing", label: "Landing page", description: "One focused page for a product, offer or campaign." },
  { id: "store", label: "Online store", description: "Products, cart and checkout." },
  { id: "other", label: "Something else", description: "Tell us about it and we will send a custom quote." },
];

/**
 * Reduction applied to the theme price when the whole website is one page
 * and the theme's starting price covers several.
 */
export const landingPageDiscountPercent = 35;

/* ------------------------------------------------------------------ */
/* Design level                                                        */
/* ------------------------------------------------------------------ */

export type DesignLevelId = "theme" | "tailored" | "bespoke";

export const designLevels: { id: DesignLevelId; label: string; description: string; percent: number; notFor: ThemeId[] }[] = [
  { id: "theme", label: "As shown", description: "The theme's layouts with your brand, words and images.", percent: 0, notFor: [] },
  { id: "tailored", label: "Tailored", description: "Sections rearranged and restyled around your content.", percent: 20, notFor: [] },
  {
    id: "bespoke",
    label: "Bespoke",
    description: "New layouts designed for you on top of the theme.",
    percent: 45,
    notFor: ["essential-studio", "christmas-limited-edition"],
  },
];

/* ------------------------------------------------------------------ */
/* Features and extra services                                         */
/* ------------------------------------------------------------------ */

export type AddOnId =
  | "animations"
  | "threeD"
  | "booking"
  | "ecommerce"
  | "forms"
  | "cms"
  | "integration"
  | "copywriting"
  | "brandKit"
  | "seo"
  | "carePlan";

export type AddOn = {
  id: AddOnId;
  group: "Features" | "Extra services";
  label: string;
  description: string;
  price: number;
  /** "once" is added to the project. "monthly" is shown separately and never added to the project total. */
  billing: "once" | "monthly";
  /** Themes whose starting price already covers this. Shown as "Included". */
  includedIn: ThemeId[];
  /** Themes this cannot be combined with, and the reason shown to the customer. */
  notFor: ThemeId[];
  notForReason?: string;
  /** Shown under "More options" to keep the first view short. */
  advanced?: boolean;
};

export const addOns: AddOn[] = [
  {
    id: "animations",
    group: "Features",
    label: "Custom animations and interactions",
    description: "Scroll-driven sections, animated transitions and interactive details beyond the theme.",
    price: 600,
    billing: "once",
    includedIn: ["luxury-signature"],
    notFor: [],
  },
  {
    id: "threeD",
    group: "Features",
    label: "3D element or special effect",
    description: "One interactive 3D object or visual effect, such as an animated logo.",
    price: 1500,
    billing: "once",
    includedIn: [],
    notFor: ["essential-studio"],
    notForReason: "3D elements need the Modern Professional theme or higher.",
    advanced: true,
  },
  {
    id: "booking",
    group: "Features",
    label: "Booking system",
    description: "Appointments or reservations through a booking service connected to your site.",
    price: 550,
    billing: "once",
    includedIn: [],
    notFor: [],
  },
  {
    id: "ecommerce",
    group: "Features",
    label: "Online store",
    description: "Product pages, cart and secure checkout for up to 25 products.",
    price: 1800,
    billing: "once",
    includedIn: [],
    notFor: ["essential-studio", "christmas-limited-edition"],
    notForReason: "An online store needs the Modern Professional or Luxury Signature theme.",
  },
  {
    id: "forms",
    group: "Features",
    label: "Advanced forms",
    description: "Multi-step or conditional forms, quote requests or file uploads. A standard contact form is always included.",
    price: 250,
    billing: "once",
    includedIn: ["luxury-signature"],
    notFor: [],
    advanced: true,
  },
  {
    id: "cms",
    group: "Features",
    label: "Content management",
    description: "Edit pages, posts or listings yourself, without touching code.",
    price: 500,
    billing: "once",
    includedIn: ["modern-professional", "luxury-signature"],
    notFor: [],
  },
  {
    id: "integration",
    group: "Features",
    label: "Extra integration",
    description: "Connect a newsletter tool, CRM, maps, chat or similar service.",
    price: 200,
    billing: "once",
    includedIn: [],
    notFor: [],
    advanced: true,
  },
  {
    id: "copywriting",
    group: "Extra services",
    label: "Copywriting",
    description: "We write the text for up to five pages from a short interview with you.",
    price: 450,
    billing: "once",
    includedIn: [],
    notFor: [],
  },
  {
    id: "brandKit",
    group: "Extra services",
    label: "Logo and brand kit",
    description: "A logo, color palette and type choices, delivered as files you own.",
    price: 750,
    billing: "once",
    includedIn: [],
    notFor: [],
  },
  {
    id: "seo",
    group: "Extra services",
    label: "Search setup",
    description: "Keyword research for your pages, search console setup and a business listing.",
    price: 350,
    billing: "once",
    includedIn: [],
    notFor: [],
    advanced: true,
  },
  {
    id: "carePlan",
    group: "Extra services",
    label: "Care plan",
    description: "Hosting oversight, updates, backups and small content changes each month.",
    price: 99,
    billing: "monthly",
    includedIn: [],
    notFor: [],
  },
];

/* ------------------------------------------------------------------ */
/* Delivery                                                            */
/* ------------------------------------------------------------------ */

export type TimelineId = "standard" | "priority" | "flexible";

export const timelines: { id: TimelineId; label: string; description: string; percent: number }[] = [
  { id: "standard", label: "Standard", description: "The theme's usual delivery time.", percent: 0 },
  { id: "priority", label: "Priority", description: "Moved to the front of the queue. Subject to availability.", percent: 25 },
  { id: "flexible", label: "Flexible", description: "No fixed date. We fit the work around other projects.", percent: -5 },
];

/* ------------------------------------------------------------------ */
/* Payment structure (shown to customers as guidance, not yet final)   */
/* ------------------------------------------------------------------ */

export const paymentTerms = {
  /** Share of the confirmed quote paid before work starts. */
  depositPercent: 50,
  /** Projects at or above this total are split into three payments instead of two. */
  milestoneThreshold: 5000,
  milestones: [
    { label: "Deposit to begin", percent: 40 },
    { label: "Design approved", percent: 30 },
    { label: "Before launch", percent: 30 },
  ],
};

/* ------------------------------------------------------------------ */
/* Limits                                                              */
/* ------------------------------------------------------------------ */

/** An estimate above this is shown as "custom quote" because the scope needs a conversation. */
export const customQuoteAbove = 20000;
