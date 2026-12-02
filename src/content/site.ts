/**
 * Site-wide settings: name, contact details, navigation and social links.
 * Edit this file to change them everywhere on the website.
 */

export type NavItem = { label: string; href: string };
export type SocialLink = { label: string; href: string };

type SiteConfig = {
  /** The official name. Always written in full: "Vantlix Digital". */
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  nav: NavItem[];
  cta: NavItem;
  social: SocialLink[];
};

export const site: SiteConfig = {
  name: "Vantlix Digital",
  title: "Vantlix Digital — Premium Website Design & Development",
  // Shown in search results and link previews. Keep it under about 160 characters.
  description:
    "Vantlix Digital designs and builds premium websites for businesses that want to look established, load fast and turn visitors into inquiries.",

  // Set NEXT_PUBLIC_SITE_URL in your environment once the domain is live.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),

  // Public contact address shown in the contact section and footer.
  email: "abduladelmailman@gmail.com",

  nav: [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "Why us", href: "/#why" },
  ],

  cta: { label: "Start a project", href: "/#contact" },

  // Add your real profiles here, for example:
  //   { label: "Instagram", href: "https://www.instagram.com/your-handle" },
  //   { label: "LinkedIn", href: "https://www.linkedin.com/company/your-page" },
  // The footer shows this list automatically and hides the block while it is empty.
  social: [],
};
