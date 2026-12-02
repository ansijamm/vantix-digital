import { formatPrice, designLevels, timelines, websiteTypes } from "@/content/pricing";
import { site } from "@/content/site";
import { getTheme } from "@/content/themes";
import type { Estimate, ProjectConfig } from "./estimate";
import type { Inquiry } from "./inquiry";
import type { ProjectBrief, ProjectContact } from "./project-request";

/**
 * Sending forms to Netlify Forms. Runs in the visitor's browser.
 *
 * Used only when the site is hosted on Netlify (see next.config.ts). Netlify
 * then keeps every order and question in the "Forms" part of your Netlify
 * dashboard and emails you. No email account, key or database is involved.
 *
 * THE FIELD NAMES BELOW MUST MATCH public/__forms.html. Netlify drops any
 * field it did not find in that file when the site was published.
 */

export type FormBackend = "netlify" | "server";

/** Decided when the site is built. "server" everywhere except on Netlify. */
export const formBackend: FormBackend = process.env.NEXT_PUBLIC_FORM_BACKEND === "netlify" ? "netlify" : "server";

/**
 * Netlify only accepts form posts that are addressed to a static file of the
 * site. This small text file (public/__vantix-digital-inbox.txt) is that file.
 * Its content does not matter.
 */
const INBOX_FILE = "__vantix-digital-inbox.txt";
const ATTEMPTS = 3;

/**
 * Returns the address of the inbox file, written differently every time.
 *
 * WHY: found by testing on the live host on 2 December 2026. If anyone sends
 * Netlify a form post it does not recognize, Netlify answers "not found" and
 * then REMEMBERS that answer for the address, so every later post to the same
 * address is refused too, real ones included, until the site is next published.
 * One stray request could silence the forms.
 *
 * The same file can be addressed in a great many equivalent spellings (a
 * letter written as itself or as its %-code). Netlify remembers answers per
 * spelling, so a spelling nobody has used before always reaches the real form
 * handler. Each send picks a new random one out of about a hundred million.
 * The ".txt" ending is always left as it is.
 */
function freshAddress(): string {
  const dot = INBOX_FILE.lastIndexOf(".");
  let address = "/";
  let changed = 0;
  for (const char of INBOX_FILE.slice(0, dot)) {
    if (Math.random() < 0.5) {
      address += char;
      continue;
    }
    const code = char.charCodeAt(0).toString(16);
    address += `%${Math.random() < 0.5 ? code : code.toUpperCase()}`;
    changed += 1;
  }
  return changed >= 4 ? address + INBOX_FILE.slice(dot) : freshAddress();
}

type Upload = { field: string; blob: Blob; filename: string };

/** A short reference the customer can quote, for example VD-261202-AB12CD. */
export function newBrowserReference(): string {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const bytes = crypto.getRandomValues(new Uint8Array(3));
  const code = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `VD-${date}-${code}`;
}

/**
 * Posts one form to Netlify. Resolves to true ONLY when Netlify answered that
 * it took the submission. Anything else (not found, blocked, offline) is false,
 * and the form then tells the visitor plainly that nothing was received.
 *
 * Checked on the live host: a post Netlify does not recognize is answered
 * "404 not found", never "ok". A refused post is tried again at a new address,
 * because a refusal means nothing was stored.
 */
async function post(form: "order" | "question", fields: Record<string, string>, uploads: Upload[] = []): Promise<boolean> {
  const send = (): Promise<Response> => {
    if (uploads.length === 0) {
      return fetch(freshAddress(), {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": form, ...fields }).toString(),
      });
    }
    // With pictures the browser must choose the encoding itself, so no Content-Type is set here.
    const data = new FormData();
    data.append("form-name", form);
    for (const [name, value] of Object.entries(fields)) data.append(name, value);
    for (const upload of uploads) data.append(upload.field, upload.blob, upload.filename);
    return fetch(freshAddress(), { method: "POST", body: data });
  };

  try {
    for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
      const response = await send();
      if (response.ok) return true;
    }
    return false;
  } catch {
    // The connection failed part-way. We cannot know what arrived, so we do not claim success.
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Ask a question                                                      */
/* ------------------------------------------------------------------ */

export function sendQuestionToNetlify(reference: string, inquiry: Inquiry, trap: string): Promise<boolean> {
  return post("question", {
    subject: `New Customer Inquiry: ${inquiry.name} (${reference})`,
    "bot-field": trap,
    reference,
    name: inquiry.name,
    email: inquiry.email,
    company: inquiry.company || "Not given",
    needs: inquiry.service || "Not given",
    timeline: inquiry.timeline || "Not given",
    message: inquiry.message,
  });
}

/* ------------------------------------------------------------------ */
/* Place an order                                                      */
/* ------------------------------------------------------------------ */

const money = (amount: number) => (amount < 0 ? `-${formatPrice(-amount)}` : formatPrice(amount));

export function sendOrderToNetlify(
  order: { reference: string; config: ProjectConfig; estimate: Estimate; brief: ProjectBrief; contact: ProjectContact },
  pictures: Blob[],
  trap: string,
): Promise<boolean> {
  const { reference, config, estimate, brief, contact } = order;
  const theme = getTheme(config.theme)?.name ?? config.theme;
  const label = <T extends { id: string; label: string }>(list: T[], id: string) => list.find((item) => item.id === id)?.label ?? id;

  const breakdown = [
    ...estimate.lines.map((line) => `${line.label}: ${line.amount === 0 ? "Included" : money(line.amount)}`),
    `Subtotal: ${money(estimate.subtotal)}`,
    ...estimate.adjustments.map((line) => `${line.label}: ${money(line.amount)}`),
  ].join("\n");

  return post(
    "order",
    {
      subject: `New ${site.name} Order: ${contact.name} (${reference})`,
      "bot-field": trap,
      reference,
      name: contact.name,
      email: contact.email,
      business: contact.company || "Not given",
      phone: contact.phone || "Not given",

      website_type: label(websiteTypes, config.websiteType),
      package_and_theme: theme,
      pages: String(config.pages),
      design_level: label(designLevels, config.designLevel),
      delivery: label(timelines, config.timeline),
      price_breakdown: breakdown,
      estimated_total: estimate.customQuote
        ? `Custom quote needed (selections so far: ${money(estimate.total)})`
        : `${money(estimate.total)} (an estimate, not yet a quote)`,
      monthly_costs: estimate.monthly.map((line) => `${line.label}: ${money(line.amount)} per month`).join("\n") || "None",
      notes_on_the_estimate: estimate.notices.join("\n") || "None",

      business_and_goals: brief.business,
      look_and_feel: brief.look || "Not given",
      liked_examples: brief.likedThemes.map((id) => getTheme(id)?.name ?? id).join(", ") || "None chosen",
      websites_they_like: brief.links.join("\n") || "None given",
      likes_and_dislikes: brief.likes || "Not given",
      other_requests: brief.requests || "Not given",
    },
    pictures.slice(0, 4).map((blob, index) => ({
      field: `reference_picture_${index + 1}`,
      blob,
      filename: `${reference}-picture-${index + 1}.jpg`,
    })),
  );
}
