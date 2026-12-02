/**
 * Copy for the home page sections that are not lists.
 * Lists live in their own files: services.ts, projects.ts, process.ts, values.ts.
 */

export const hero = {
  eyebrow: "Website design & development studio",
  // Each line of the main headline. `accent` is set in the italic serif.
  titleLines: [
    { text: "Websites with presence.", accent: "" },
    { text: "Built with ", accent: "precision." },
  ],
  lead: "Vantlix Digital designs and builds premium websites for businesses that want to look established, load fast and turn visitors into inquiries.",
  primaryCta: { label: "Start a project", href: "/#contact" },
  secondaryCta: { label: "View our work", href: "/#work" },
};

export const about = {
  statement:
    "Vantlix Digital is a website design and development studio. We partner with businesses that take their image seriously, and build them websites that look exceptional, load quickly and are simple to run.",
  principles: [
    {
      title: "Design-led",
      text: "Every project starts with a considered visual direction, shaped around your brand rather than a template.",
    },
    {
      title: "Engineered properly",
      text: "Clean, modern code that is fast, accessible and built to be maintained for years.",
    },
    {
      title: "Yours to own",
      text: "You keep the code, the content and the accounts. No lock-in and no hidden dependencies.",
    },
  ],
};

export const servicesIntro =
  "From a first website to a full rebuild, we cover the design, the engineering and the fine-tuning that makes a site perform.";

export const workIntro =
  "A selection of demonstration concepts that show how we approach different kinds of business. Each one is an original design exercise by Vantlix Digital, not a client project.";

export const processIntro =
  "A clear, five-stage process keeps every project predictable, from the first conversation to the day your site goes live.";

export const whyIntro = "Four standards we hold on every project, whatever its size.";

export const contact = {
  lead: "Share a few details about what you need. We will reply by email to arrange a conversation.",
  privacyNote: "Your details are used only to respond to this inquiry.",
};
