/**
 * The studio: who is behind Vantlix Digital and how the two of them work.
 *
 * ONLY FACTS CONFIRMED BY THE OWNERS GO IN THE PUBLIC FIELDS.
 * Everything below was confirmed by the owner on 1 December 2026.
 * Anything still missing is listed under `needsInput`. Those notes are shown on
 * the page while developing (npm run dev) and are never shown on the live site.
 */

export type Founder = {
  id: string;
  name: string;
  /** Title exactly as confirmed by the owners. */
  role: string;
  initials: string;
  /** Short introduction. */
  bio: string;
  /** What this person does on a client's project. */
  onYourProject: string[];
  /** Areas of responsibility, shown as small tags. */
  focus: string[];
  /** Who a client should turn to for what. */
  talkTo: string;
  /** Optional portrait in /public/team/, for example "/team/abdullah-adel.jpg". */
  photo?: string;
  /** Information still wanted from the owners. Development only. */
  needsInput: string[];
};

export const founders: Founder[] = [
  {
    id: "abdullah-adel",
    name: "Abdullah Adel",
    role: "Co-Founder and Website Creator",
    initials: "AA",
    bio: "Abdullah designs and builds every Vantlix Digital website, including this one. He takes a project from the first layout to the finished code, so the person who designs your site is the person who makes it work.",
    onYourProject: [
      "Designs the look and layout of every page",
      "Builds the site by hand and tests it on phones, tablets and computers",
      "Creates the motion: scroll effects, transitions and 3D details",
      "Designs logos and brand identity when you need one",
      "Sets up online stores, and tunes speed and search basics before launch",
    ],
    focus: ["Website design", "Website development", "Animation and 3D", "Branding and logos", "Online stores", "Speed and search setup"],
    talkTo: "Talk to Abdullah about design, features and anything technical.",
    needsInput: ["A portrait photo (optional)", "A line or two in your own words (optional)"],
  },
  {
    id: "giovanni-stanley",
    name: "Giovanni Stanley",
    role: "Co-Founder and Business Partner",
    initials: "GS",
    bio: "Giovanni looks after the people side of Vantlix Digital. He is the one who answers when you first get in touch and who keeps you informed while your website is being built. He also runs our marketing and social media.",
    onYourProject: [
      "Answers your first message and learns what you need",
      "Keeps you updated from the first conversation to launch day",
      "Makes sure your questions reach the right person quickly",
      "Runs Vantlix Digital's marketing and social media",
    ],
    focus: ["Client communication", "Project updates", "Marketing", "Social media"],
    talkTo: "Talk to Giovanni about getting started, timing and how your project is going.",
    needsInput: ["A portrait photo (optional)", "A line or two in his own words (optional)"],
  },
];

export const studio = {
  story:
    "Vantlix Digital is run by its two co-founders, Abdullah Adel and Giovanni Stanley. There are no account managers and no hand-offs to strangers: when you start a project, you deal with the two of us from the first message to launch day.",
  vision:
    "Our aim is to make a premium website reachable for businesses of every size, with a clear price before any work starts and nothing that locks you in afterwards.",
  /** Shown in development only. */
  needsInput: ["How Vantlix Digital started, in 2 to 3 sentences (optional)", "Where you are based, if you want it shown"],
  /** How the two work with clients. Each line was confirmed by the owner. */
  howWeWork: [
    {
      icon: "clock" as const,
      title: "A reply within one business day",
      text: "Every message and inquiry gets an answer within one business day.",
    },
    {
      icon: "globe" as const,
      title: "Wherever you are",
      text: "Projects are run remotely, so we work with clients anywhere.",
    },
    {
      icon: "line" as const,
      title: "A direct line to both of us",
      text: "Reach either of us by email, phone, Instagram or Discord.",
    },
  ],
};
