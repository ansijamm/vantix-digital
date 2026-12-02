import { themes } from "@/content/themes";
import { EMAIL_PATTERN, line, text } from "./inquiry";

/**
 * Rules for a project request sent from the builder at /start.
 * Shared by the browser (to guide the customer) and the server (which never
 * trusts the browser and checks everything again).
 */

export const uploadRules = {
  /** Formats the customer may pick. The browser converts every one to JPEG before sending. */
  accept: ["image/jpeg", "image/png", "image/webp"],
  maxFiles: 4,
  /** Largest original the browser will open, in bytes. */
  maxOriginalBytes: 12 * 1024 * 1024,
  /** Largest file the server will accept after conversion, in bytes. */
  maxBytes: 900 * 1024,
  /** Longest side after conversion, in pixels. */
  maxDimension: 1600,
};

export const briefLimits = { business: { min: 20, max: 1500 }, long: 1500, link: 300, maxLinks: 5 };

export type ProjectBrief = {
  /** The business, its audience and its goals. Required. */
  business: string;
  /** What the website should look and feel like. */
  look: string;
  /** What they like or dislike about their references. */
  likes: string;
  /** Anything else. */
  requests: string;
  /** Websites they like. */
  links: string[];
  /** Our theme examples they like, by theme id. */
  likedThemes: string[];
};

export type ProjectContact = { name: string; email: string; company: string; phone: string };

export const emptyBrief: ProjectBrief = { business: "", look: "", likes: "", requests: "", links: [], likedThemes: [] };
export const emptyContact: ProjectContact = { name: "", email: "", company: "", phone: "" };

export type RequestErrors = Partial<Record<keyof ProjectBrief | keyof ProjectContact, string>>;

function cleanLink(value: unknown): string | null {
  const raw = line(value);
  if (!raw || raw.length > briefLimits.link) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function validateBrief(input: Record<string, unknown>): { data: ProjectBrief; errors: RequestErrors } {
  const errors: RequestErrors = {};
  const long = (value: unknown) => text(value).replace(/\r\n/g, "\n");

  const rawLinks = Array.isArray(input.links) ? input.links.filter((item) => typeof item === "string" && item.trim() !== "") : [];
  const links = rawLinks.map(cleanLink);
  if (rawLinks.length > briefLimits.maxLinks) errors.links = `Please add no more than ${briefLimits.maxLinks} links.`;
  else if (links.some((link) => link === null)) errors.links = "One of the links is not a valid web address.";

  const data: ProjectBrief = {
    business: long(input.business),
    look: long(input.look),
    likes: long(input.likes),
    requests: long(input.requests),
    links: links.filter((link): link is string => link !== null).slice(0, briefLimits.maxLinks),
    likedThemes: Array.isArray(input.likedThemes)
      ? [...new Set(input.likedThemes.filter((id): id is string => themes.some((theme) => theme.id === id)))]
      : [],
  };

  if (data.business.length < briefLimits.business.min)
    errors.business = `Please tell us a little about your business and goals (at least ${briefLimits.business.min} characters).`;
  else if (data.business.length > briefLimits.business.max) errors.business = `Please keep this under ${briefLimits.business.max} characters.`;

  for (const field of ["look", "likes", "requests"] as const) {
    if (data[field].length > briefLimits.long) errors[field] = `Please keep this under ${briefLimits.long} characters.`;
  }

  return { data, errors };
}

export function validateContact(input: Record<string, unknown>): { data: ProjectContact; errors: RequestErrors } {
  const errors: RequestErrors = {};
  const data: ProjectContact = {
    name: line(input.name),
    email: line(input.email).toLowerCase(),
    company: line(input.company),
    phone: line(input.phone),
  };

  if (data.name.length < 2) errors.name = "Please enter your name.";
  else if (data.name.length > 80) errors.name = "Please keep your name under 80 characters.";

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > 254 || !EMAIL_PATTERN.test(data.email))
    errors.email = "Please enter a valid email address, for example name@company.com.";

  if (data.company.length > 120) errors.company = "Please keep the company name under 120 characters.";
  if (data.phone && !/^[0-9+().\-\s]{6,30}$/.test(data.phone)) errors.phone = "Please enter a phone number using digits only.";

  return { data, errors };
}

/** A JPEG starts with FF D8 FF and ends with FF D9. Anything else is refused. */
export function isJpeg(bytes: Uint8Array): boolean {
  return (
    bytes.length > 4 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff &&
    bytes[bytes.length - 2] === 0xff &&
    bytes[bytes.length - 1] === 0xd9
  );
}
