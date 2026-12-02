/**
 * The five stages shown in the Process section.
 */

export type ProcessStep = {
  title: string;
  summary: string;
  outcomes: string[];
};

export const processSteps: ProcessStep[] = [
  {
    title: "Discovery",
    summary: "We learn your business, your customers and your goals, and review what you have today.",
    outcomes: ["Goals and measures of success", "Audience and competitor review", "Scope and timeline"],
  },
  {
    title: "Strategy",
    summary: "We plan the structure, content and features the website needs to do its job.",
    outcomes: ["Sitemap and page priorities", "Content plan", "Technical approach"],
  },
  {
    title: "Design",
    summary: "We design the look, feel and motion of every key page and refine it with you.",
    outcomes: ["Visual direction", "Responsive page designs", "Interaction and motion"],
  },
  {
    title: "Development",
    summary: "We build the site by hand, test it across devices and load your content.",
    outcomes: ["Custom build", "Performance and accessibility checks", "Content loading"],
  },
  {
    title: "Launch",
    summary: "We deploy to accounts you own, check everything live and hand over the keys.",
    outcomes: ["Deployment on your domain", "Post-launch checks", "Handover and documentation"],
  },
];
