/**
 * Services shown in the Services section and offered in the inquiry form.
 * Add, remove or reorder entries here. Numbers are generated automatically.
 */

export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "website-design",
    title: "Website Design",
    summary: "Distinctive design shaped around your brand and your customers.",
    detail:
      "We design every key page from a blank canvas: layout, typography, color and motion. The result is a site that looks like your business and guides visitors toward getting in touch.",
    deliverables: [
      "Visual direction and art direction",
      "Page designs for desktop, tablet and mobile",
      "Reusable design system",
      "Interaction and motion design",
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    summary: "Hand-built, fast and maintainable code on a modern stack.",
    detail:
      "We turn approved designs into a production website using current, well-supported technology. The code is yours, documented and ready for any developer to continue.",
    deliverables: [
      "Custom front-end build",
      "Responsive and cross-browser tested",
      "Content that is simple to update",
      "Deployment and handover documentation",
    ],
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    summary: "Keep what works, rebuild what does not.",
    detail:
      "We review your current site, keep the content and pages that earn their place, and rebuild the rest with a clearer structure and a sharper look.",
    deliverables: [
      "Review of the existing website",
      "Refined structure and content hierarchy",
      "New visual design",
      "Careful migration with redirects",
    ],
  },
  {
    id: "ecommerce",
    title: "Ecommerce",
    summary: "Online stores designed to make buying effortless.",
    detail:
      "We design and build storefronts where products are easy to find, pages load quickly and checkout is clear from the first step to the last.",
    deliverables: [
      "Product, collection and cart design",
      "Secure checkout integration",
      "Payment and delivery setup",
      "Performance-tuned product pages",
    ],
  },
  {
    id: "business-websites",
    title: "Business Websites",
    summary: "A clear, credible home for your company online.",
    detail:
      "We build company websites that explain what you do, show why you are the right choice and make it easy for a customer to take the next step.",
    deliverables: [
      "Service and company pages",
      "Inquiry forms that reach your inbox",
      "Search engine foundations",
      "Simple content updates",
    ],
  },
  {
    id: "optimization",
    title: "Optimization",
    summary: "Make the website you already have faster, clearer and easier to find.",
    detail:
      "We measure how your site performs today, then fix what slows it down, hides it from search engines or gets in a visitor's way.",
    deliverables: [
      "Speed and Core Web Vitals tuning",
      "Technical SEO fixes",
      "Accessibility improvements",
      "Conversion review",
    ],
  },
];

/** Choices offered in the "What do you need?" field of the inquiry form. */
export const serviceOptions: string[] = [...services.map((service) => service.title), "Not sure yet"];
