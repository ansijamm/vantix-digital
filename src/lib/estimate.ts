import {
  addOns,
  customQuoteAbove,
  designLevels,
  landingPageDiscountPercent,
  paymentTerms,
  themePricing,
  timelines,
  websiteTypes,
  type AddOnId,
  type DesignLevelId,
  type TimelineId,
  type WebsiteTypeId,
} from "@/content/pricing";
import { getTheme, type ThemeId } from "@/content/themes";

/**
 * The estimate calculator. One function, used by the project builder in the
 * browser (live price) and again by the server when a request is submitted,
 * so the customer can never send us a total the price list does not support.
 */

export type ProjectConfig = {
  websiteType: WebsiteTypeId;
  theme: ThemeId;
  pages: number;
  designLevel: DesignLevelId;
  addOns: AddOnId[];
  /** Number of extra integrations, when the "integration" add-on is selected. */
  integrations: number;
  timeline: TimelineId;
};

export type EstimateLine = { label: string; amount: number; note?: string };

export type Estimate = {
  lines: EstimateLine[];
  subtotal: number;
  adjustments: EstimateLine[];
  total: number;
  /** Recurring charges, listed apart and never added to the project total. */
  monthly: EstimateLine[];
  /** How the confirmed quote would be paid. */
  payments: EstimateLine[];
  /** True when the request cannot be priced automatically. */
  customQuote: boolean;
  /** Why a custom quote is needed, or why an option was changed. Shown to the customer. */
  notices: string[];
};

export const defaultConfig: ProjectConfig = {
  websiteType: "business",
  theme: "modern-professional",
  pages: themePricing["modern-professional"].pagesIncluded,
  designLevel: "theme",
  addOns: [],
  integrations: 1,
  timeline: "standard",
};

const round5 = (value: number) => Math.round(value / 5) * 5;

/** Is this option allowed with this theme? */
export function addOnState(id: AddOnId, theme: ThemeId): { available: boolean; included: boolean; reason?: string } {
  const addOn = addOns.find((item) => item.id === id);
  if (!addOn) return { available: false, included: false };
  if (addOn.notFor.includes(theme)) return { available: false, included: false, reason: addOn.notForReason };
  return { available: true, included: addOn.includedIn.includes(theme) };
}

/**
 * Makes a configuration consistent: removes options the theme does not allow,
 * applies the rules for landing pages and stores, and keeps numbers in range.
 * Returns the cleaned configuration and a note for each thing it changed.
 */
export function normalizeConfig(input: ProjectConfig): { config: ProjectConfig; notices: string[] } {
  const notices: string[] = [];
  const pricing = themePricing[input.theme];
  const config: ProjectConfig = { ...input, addOns: [...new Set(input.addOns)] };

  // A landing page is one page.
  if (config.websiteType === "landing") config.pages = 1;

  // An online store needs the store feature, which some themes cannot carry.
  if (config.websiteType === "store") {
    const store = addOnState("ecommerce", config.theme);
    if (!store.available) {
      notices.push(store.reason ?? "An online store is not available with this theme.");
    } else if (!config.addOns.includes("ecommerce")) {
      config.addOns.push("ecommerce");
    }
  }

  // Drop anything the theme does not allow.
  config.addOns = config.addOns.filter((id) => {
    const state = addOnState(id, config.theme);
    if (!state.available && state.reason && !notices.includes(state.reason)) notices.push(state.reason);
    return state.available;
  });

  const level = designLevels.find((item) => item.id === config.designLevel);
  if (!level || level.notFor.includes(config.theme)) {
    if (level) notices.push(`The ${level.label.toLowerCase()} design level is not offered with ${getTheme(config.theme)?.name}.`);
    config.designLevel = "theme";
  }

  config.pages = Math.min(Math.max(Math.round(Number(config.pages) || 1), 1), 40);
  if (config.pages < pricing.pagesIncluded && config.websiteType !== "landing") config.pages = Math.max(config.pages, 1);
  config.integrations = Math.min(Math.max(Math.round(Number(config.integrations) || 1), 1), 6);

  return { config, notices };
}

export function estimate(input: ProjectConfig): Estimate {
  const { config, notices } = normalizeConfig(input);
  const theme = getTheme(config.theme);
  const pricing = themePricing[config.theme];
  const lines: EstimateLine[] = [];
  const monthly: EstimateLine[] = [];
  let customQuote = false;

  if (!theme || theme.status !== "available") {
    return { lines, subtotal: 0, adjustments: [], total: 0, monthly, payments: [], customQuote: true, notices: ["This theme is no longer available."] };
  }

  if (config.websiteType === "other") {
    customQuote = true;
    notices.push("Tell us what you have in mind and we will send a custom quote.");
  }
  if (config.websiteType === "store" && !config.addOns.includes("ecommerce")) customQuote = true;

  // Theme
  lines.push({ label: `${theme.name} theme`, amount: pricing.from, note: `Includes ${pricing.pagesIncluded} ${pricing.pagesIncluded === 1 ? "page" : "pages"}` });

  // A single page on a theme priced for several pages costs less.
  if (config.websiteType === "landing" && pricing.pagesIncluded > 1) {
    lines.push({
      label: "Single-page website",
      amount: -round5((pricing.from * landingPageDiscountPercent) / 100),
      note: `${landingPageDiscountPercent}% off the theme price`,
    });
  }

  // Pages
  const extraPages = Math.max(0, config.pages - pricing.pagesIncluded);
  if (config.pages > pricing.maxPages) {
    customQuote = true;
    notices.push(`More than ${pricing.maxPages} pages with ${theme.name} needs a custom quote.`);
  } else if (extraPages > 0) {
    lines.push({ label: `${extraPages} extra ${extraPages === 1 ? "page" : "pages"}`, amount: extraPages * pricing.extraPage, note: `${pricing.extraPage} each` });
  }

  // Design level
  const level = designLevels.find((item) => item.id === config.designLevel);
  if (level && level.percent > 0) {
    lines.push({ label: `${level.label} design`, amount: round5((pricing.from * level.percent) / 100), note: `${level.percent}% of the theme price` });
  }

  // Features and services
  for (const addOn of addOns) {
    if (!config.addOns.includes(addOn.id)) continue;
    const state = addOnState(addOn.id, config.theme);
    if (!state.available) continue;
    if (addOn.billing === "monthly") {
      monthly.push({ label: addOn.label, amount: addOn.price, note: "per month" });
      continue;
    }
    if (state.included) {
      lines.push({ label: addOn.label, amount: 0, note: "Included in this theme" });
      continue;
    }
    if (addOn.id === "integration") {
      lines.push({
        label: `${config.integrations} extra ${config.integrations === 1 ? "integration" : "integrations"}`,
        amount: addOn.price * config.integrations,
        note: `${addOn.price} each`,
      });
      continue;
    }
    lines.push({ label: addOn.label, amount: addOn.price });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);

  // Delivery
  const adjustments: EstimateLine[] = [];
  const timeline = timelines.find((item) => item.id === config.timeline) ?? timelines[0];
  if (timeline.percent !== 0) {
    adjustments.push({
      label: `${timeline.label} delivery`,
      amount: round5((subtotal * timeline.percent) / 100),
      note: `${timeline.percent > 0 ? "+" : ""}${timeline.percent}%`,
    });
  }

  const total = subtotal + adjustments.reduce((sum, line) => sum + line.amount, 0);

  if (total > customQuoteAbove) {
    customQuote = true;
    notices.push("A project of this size is planned together. We will send a custom quote.");
  }

  // Payment schedule. The last payment is whatever remains, so the parts always add up to the total.
  const steps =
    total >= paymentTerms.milestoneThreshold
      ? paymentTerms.milestones
      : [
          { label: "Deposit to begin", percent: paymentTerms.depositPercent },
          { label: "Before launch", percent: 100 - paymentTerms.depositPercent },
        ];
  let scheduled = 0;
  const payments: EstimateLine[] = steps.map((step, index) => {
    const amount = index === steps.length - 1 ? total - scheduled : round5((total * step.percent) / 100);
    scheduled += amount;
    return { label: step.label, amount, note: `${step.percent}%` };
  });

  return { lines, subtotal, adjustments, total, monthly, payments, customQuote, notices: [...new Set(notices)] };
}

/** Checks that a submitted configuration only uses values from the price list. */
export function isValidConfig(value: unknown): value is ProjectConfig {
  if (!value || typeof value !== "object") return false;
  const config = value as Record<string, unknown>;
  return (
    websiteTypes.some((item) => item.id === config.websiteType) &&
    typeof config.theme === "string" &&
    config.theme in themePricing &&
    typeof config.pages === "number" &&
    Number.isFinite(config.pages) &&
    designLevels.some((item) => item.id === config.designLevel) &&
    Array.isArray(config.addOns) &&
    config.addOns.every((id) => addOns.some((item) => item.id === id)) &&
    typeof config.integrations === "number" &&
    Number.isFinite(config.integrations) &&
    timelines.some((item) => item.id === config.timeline)
  );
}
