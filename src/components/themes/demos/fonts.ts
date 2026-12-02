import { Archivo, Cormorant_Garamond, DM_Sans, DM_Serif_Display, Jost, Playfair_Display } from "next/font/google";

/**
 * Typefaces used only inside the four theme examples, so that each example has
 * a voice of its own. They are downloaded once when the site is built and then
 * served from this website (nothing is requested from Google by visitors).
 * `preload: false` keeps them off pages that do not show an example.
 */

/* Essential Studio: friendly and warm */
export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap", preload: false });
export const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
  preload: false,
});

/* Modern Professional: confident and tight */
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", preload: false });

/* Luxury Signature and Christmas Limited Edition */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});
export const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap", preload: false });
export const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
  preload: false,
});
