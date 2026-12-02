/**
 * The studio: who is behind Vantlix Digital, how it works and what it stands for.
 *
 * ONLY VERIFIED FACTS GO IN THE PUBLIC FIELDS.
 * Anything the owners have not confirmed is listed under `needsInput`. Those
 * notes are shown on the page while developing (npm run dev) and are never
 * shown on the live website. Fill in the public fields, then delete the note.
 */

export type Founder = {
  id: string;
  name: string;
  /** Title exactly as confirmed by the owners. */
  role: string;
  initials: string;
  /** One or two sentences, verified. */
  summary: string;
  /** Confirmed areas of responsibility. Leave empty until confirmed. */
  responsibilities: string[];
  /** Optional portrait in /public/team/, for example "/team/abdullah-adel.jpg". */
  photo?: string;
  /** Information still needed from the owners. Development only. */
  needsInput: string[];
};

export const founders: Founder[] = [
  {
    id: "abdullah-adel",
    name: "Abdullah Adel",
    role: "Website Creator",
    initials: "AA",
    summary:
      "Abdullah created the Vantlix Digital website and is responsible for website design and development on every project.",
    responsibilities: ["Website design", "Website development"],
    needsInput: [
      "A short introduction in your own words (2 to 3 sentences)",
      "Specialties or tools you want named",
      "A portrait photo (optional)",
    ],
  },
  {
    id: "gioanni-stanly",
    name: "Gioanni Stanly",
    role: "Business Partner",
    initials: "GS",
    summary: "Gioanni is the business partner behind Vantlix Digital alongside Abdullah.",
    responsibilities: [],
    needsInput: [
      "Gioanni's responsibilities and specialties",
      "A short introduction in his own words (2 to 3 sentences)",
      "A portrait photo (optional)",
    ],
  },
];

export const studio = {
  heading: "A two-person studio. You work with us directly.",
  story:
    "Vantlix Digital is run by two people, Abdullah Adel and Gioanni Stanly. There are no account managers and no hand-offs to strangers: when you start a project, you deal with the two of us from the first message to launch day.",
  vision:
    "Our aim is to make a premium website reachable for businesses of every size, with a clear price before any work starts and nothing that locks you in afterwards.",
  /** Shown in development only. */
  needsInput: ["How Vantlix Digital started, in 2 to 3 sentences (optional)", "Where you are based, if you want it shown"],
  approach: [
    {
      title: "Direct contact",
      text: "You talk to the people doing the work. Questions get a straight answer, not a ticket number.",
    },
    {
      title: "A clear price first",
      text: "You see an estimate while you choose your options, and a confirmed quote before anything is paid.",
    },
    {
      title: "Yours to keep",
      text: "The finished website, its content and its accounts belong to you.",
    },
  ],
};
