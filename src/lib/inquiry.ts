import { serviceOptions } from "@/content/services";

/**
 * Inquiry form rules. This one file is used by the form in the browser AND by
 * the server route, so both always agree on what a valid inquiry is.
 */

export const timelineOptions = ["As soon as possible", "Within 1 to 3 months", "Within 3 to 6 months", "Flexible"];

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
};

export type InquiryField = keyof Inquiry;
export type FieldErrors = Partial<Record<InquiryField, string>>;

export const emptyInquiry: Inquiry = { name: "", email: "", company: "", service: "", timeline: "", message: "" };

export const limits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 20, max: 4000 },
};

export const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
// Control characters other than tab, line feed and carriage return.
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const text = (value: unknown): string => (typeof value === "string" ? value.replace(CONTROL_CHARACTERS, "").trim() : "");
/** Single-line fields may not contain line breaks (also blocks email header injection). */
export const line = (value: unknown): string => text(value).replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ");

export type ValidationResult = { ok: true; data: Inquiry } | { ok: false; errors: FieldErrors };

export function validateInquiry(input: Record<string, unknown>): ValidationResult {
  const data: Inquiry = {
    name: line(input.name),
    email: line(input.email).toLowerCase(),
    company: line(input.company),
    service: line(input.service),
    timeline: line(input.timeline),
    message: text(input.message).replace(/\r\n/g, "\n"),
  };

  const errors: FieldErrors = {};

  if (data.name.length < limits.name.min) errors.name = "Please enter your name.";
  else if (data.name.length > limits.name.max) errors.name = `Please keep your name under ${limits.name.max} characters.`;

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > limits.email.max || !EMAIL_PATTERN.test(data.email))
    errors.email = "Please enter a valid email address, for example name@company.com.";

  if (data.company.length > limits.company.max)
    errors.company = `Please keep the company name under ${limits.company.max} characters.`;

  if (data.service && !serviceOptions.includes(data.service)) errors.service = "Please choose one of the listed options.";
  if (data.timeline && !timelineOptions.includes(data.timeline)) errors.timeline = "Please choose one of the listed options.";

  if (data.message.length < limits.message.min)
    errors.message = `Please write a little more, so we can give you a useful answer (at least ${limits.message.min} characters).`;
  else if (data.message.length > limits.message.max)
    errors.message = `Please keep your message under ${limits.message.max} characters.`;
  else if ((data.message.match(/https?:\/\//gi) ?? []).length > 5) errors.message = "Please include no more than five links.";

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}
