/**
 * The four standards shown in the "Why Vantlix Digital" section.
 * `icon` must be one of: "quality" | "performance" | "communication" | "detail".
 */

export type ValueIcon = "quality" | "performance" | "communication" | "detail";

export type Value = {
  icon: ValueIcon;
  title: string;
  text: string;
};

export const values: Value[] = [
  {
    icon: "quality",
    title: "Quality",
    text: "Considered design and careful engineering on every page. Nothing templated, nothing rushed.",
  },
  {
    icon: "performance",
    title: "Performance",
    text: "Lean code, optimized assets and modern hosting, so pages load quickly on any device.",
  },
  {
    icon: "communication",
    title: "Communication",
    text: "Clear timelines, plain language and regular updates. You always know where your project stands.",
  },
  {
    icon: "detail",
    title: "Attention to detail",
    text: "Spacing, type, motion and edge cases are refined until the whole site feels deliberate.",
  },
];
