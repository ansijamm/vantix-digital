/**
 * Site-wide settings: name, contact details, navigation and social links.
 * Edit this file to change them everywhere on the website.
 */

export type NavItem = { label: string; href: string };
export type SocialLink = { label: string; href: string };

/** Contact details exactly as supplied by the owners. Do not "correct" the spelling of a username. */
type ContactConfig = {
  phone: { display: string; href: string };
  instagram: { handle: string; href: string };
  discord: { username: string };
};

type SiteConfig = {
  /** The official name. Always written in full: "Vantix Digital". */
  name: string;
  title: string;
  description: string;
  url: string;
  email: string;
  contact: ContactConfig;
  nav: NavItem[];
  cta: NavItem;
  ask: NavItem;
  social: SocialLink[];
};

export const site: SiteConfig = {
  name: "Vantix Digital",
  title: "Vantix Digital — Premium Website Design & Development",
  // Shown in search results and link previews. Keep it under about 160 characters.
  description:
    "Vantix Digital designs and builds premium websites for businesses that want to look established, load fast and turn visitors into inquiries.",

  // Set NEXT_PUBLIC_SITE_URL in your environment once the domain is live.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),

  // Public contact address shown in the contact section and footer.
  email: "abduladelmailman@gmail.com",

  contact: {
    // The link assumes a United States number (+1).
    phone: { display: "716-936-5478", href: "tel:+17169365478" },
    // The handle is written exactly as supplied.
    instagram: { handle: "@vantix.digitals", href: "https://www.instagram.com/vantix.digitals/" },
    // A Discord username, not a server. There is no invite link.
    discord: { username: "itspect" },
  },

  nav: [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Themes", href: "/themes" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
  ],

  // The two main actions, used by the header, footer and every page that offers them.
  // "Place an order" opens the step-by-step order process; "Ask a question" opens the inquiry form.
  cta: { label: "Place an order", href: "/start" },
  ask: { label: "Ask a question", href: "/contact" },

  // Add your real profiles here, for example:
  //   { label: "Instagram", href: "https://www.instagram.com/your-handle" },
  //   { label: "LinkedIn", href: "https://www.linkedin.com/company/your-page" },
  // The footer shows this list automatically and hides the block while it is empty.
  social: [],
};
