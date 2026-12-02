/**
 * Client testimonials.
 *
 * THE LIST IS EMPTY ON PURPOSE. Vantlix Digital has no client testimonials yet,
 * and invented ones are never used. While the list is empty the testimonial
 * section does not appear on the website at all.
 *
 * To add a real one, with the client's permission:
 *
 *   {
 *     quote: "What the client actually said.",
 *     name: "Their name",
 *     business: "Their business",
 *     // Optional: the portfolio project this belongs to (its slug in projects.ts).
 *     project: "client-name",
 *   },
 */

export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  project?: string;
};

export const testimonials: Testimonial[] = [];
