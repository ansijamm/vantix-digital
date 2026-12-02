# Third-party licenses

This file lists the third-party software, fonts and photographs the website uses. Versions and license names were read from the installed packages on 1 December 2026. The photographs were added on 2 December 2026.

Your own code, text, logo and artwork are **not** covered by any of these licenses. They belong to Vantix Digital.

## Software shipped to visitors (runs in the browser or on the server)

| Package | Version | License | Used for |
| --- | --- | --- | --- |
| `next` | 16.4.6 | MIT | Website framework |
| `react`, `react-dom` | 19.3.1 | MIT | User interface |
| `framer-motion` | 14.14.0 | MIT | Component animation, page transitions |
| `gsap` (with ScrollTrigger) | 3.15.1 | GSAP Standard "no charge" license | Scroll-driven animation |
| `lenis` | 1.3.30 | MIT | Smooth scrolling |
| `three` | 0.187.0 | MIT | 3D rendering |
| `@react-three/fiber` | 9.8.2 | MIT | React bindings for three.js |

## Software used only to build and check the site

| Package | Version | License | Used for |
| --- | --- | --- | --- |
| `typescript` | 6.0.3 | Apache-2.0 | Type checking |
| `tailwindcss`, `@tailwindcss/postcss` | 4.3.5 | MIT | Styling |
| `eslint`, `eslint-config-next` | 9.39.5 / 16.4.6 | MIT | Code checks |
| `@types/node`, `@types/react`, `@types/react-dom`, `@types/three` | see `package.json` | MIT | Type definitions |
| `sharp` (installed with Next.js) | 0.35.6 | Apache-2.0 | Image processing: PNG icon export, optimizing the example photographs |

No package was added for the theme store, the four example websites, the order process, saving orders and questions, uploads, payments or the security policy. Those features use what Node.js and Next.js already provide and call Resend and Stripe directly over HTTPS.

## The one license that is not standard open source: GSAP

GSAP is free to use, including on commercial websites like this one, under GreenSock's **Standard "no charge" license**:

https://gsap.com/standard-license

It is not an open-source license. GSAP remains the property of its owner and the license carries conditions, for example on using GSAP inside products that compete with its owner's own visual animation tools. A normal business website is the intended use. Read the full text at the link above before relying on this summary, and read it again if you ever plan to build a product (rather than a website) on top of this code.

If you ever need to remove GSAP: it is used in five files (`SmoothScroll.tsx`, `Hero.tsx`, `About.tsx`, `Process.tsx` and `FooterParts.tsx`). Each use is a small, self-contained scroll effect that can be rewritten with Framer Motion's `useScroll`, which is already in the project under the MIT license.

## What the MIT and Apache-2.0 licenses ask of you

Both allow commercial use, modification and distribution at no cost. Their main condition is that the copyright and license notices stay with copies of the software. The notices are inside each package folder in `node_modules/`, and this file records them for the project, so keep this file with the code. Neither license asks for a visible credit on the website.

This is a plain-language summary, not legal advice. The license texts themselves are the authority.

## Fonts

| Font | License | Source | How it is used |
| --- | --- | --- | --- |
| Geist | SIL Open Font License 1.1 | Google Fonts | Headings and body text |
| Geist Mono | SIL Open Font License 1.1 | Google Fonts | Small labels |
| Instrument Serif | SIL Open Font License 1.1 | Google Fonts | Italic accents |
| DM Sans, DM Serif Display | SIL Open Font License 1.1 | Google Fonts | Essential Studio example only |
| Archivo | SIL Open Font License 1.1 | Google Fonts | Modern Professional example only |
| Cormorant Garamond | SIL Open Font License 1.1 | Google Fonts | Luxury Signature example only |
| Playfair Display | SIL Open Font License 1.1 | Google Fonts | Christmas Limited Edition example only |
| Jost | SIL Open Font License 1.1 | Google Fonts | Luxury Signature and Christmas examples |

The fonts are downloaded once at build time by Next.js (`next/font`) and then served from your own website. Visitors' browsers make no requests to Google. The Open Font License allows free commercial use; the fonts may not be sold on their own. The six example fonts are declared in `src/components/themes/demos/fonts.ts` and load only on pages that show an example.

The license named for each font is the one Google Fonts publishes for it. It was not re-read from each font file.

The logo does **not** use any font. Every letter of the VANTIX DIGITAL wordmark is drawn as a shape in `scripts/generate-brand.mjs`, so the logo carries no font license.

## Photographs

The four example websites use 14 stock photographs from Unsplash. They appear **only inside the examples**, as sample content. They are not presented as Vantix Digital's own work or as any client's.

**License: the Unsplash License** (https://unsplash.com/license). In plain words: free to download and use, for commercial and non-commercial purposes, without asking permission and without paying. Credit is appreciated but not required. Two things it does not allow: selling the pictures unchanged, and collecting them to build a competing picture service. The license covers the photograph itself. It does not cover people, trademarks or artworks that appear in a photograph, which is why those were avoided.

**Downloaded:** 2 December 2026, for all 14. Each file was then resized to 1600 pixels wide and re-saved as a JPEG of 150 to 350 KB by `scripts/optimize-theme-photos.mjs`, which also removes camera details. A 640-pixel copy (`-sm`) of each is used for the small pictures in the store.

| File in `public/themes/` | What it shows | Photographer | Original page on Unsplash |
| --- | --- | --- | --- |
| `essential-hero.jpg` | Rustic loaves on a baker's table | Eric Prouzet | https://unsplash.com/photos/a-bunch-of-breads-that-are-on-a-table-Q7b7nURc0YE |
| `essential-loaf.jpg` | A round sourdough loaf on a board | Sergio Arteaga | https://unsplash.com/photos/a-loaf-of-bread-sitting-on-top-of-a-wooden-cutting-board-255I5G9RUE8 |
| `essential-pastry.jpg` | Croissants on a cooling rack | Bethany Wigmore | https://unsplash.com/photos/brown-bread-on-black-metal-rack-6ECvZJ547l4 |
| `essential-cafe.jpg` | Croissants and two coffees on a wooden table | Yusuf Gündüz | https://unsplash.com/photos/a-white-plate-topped-with-croissants-next-to-a-cup-of-coffee-750SN6R3nXU |
| `modern-hero.jpg` | A row of dumbbells | Jason Grant | https://unsplash.com/photos/a-row-of-dumbs-in-a-gym-m4Jqyv5VwqY |
| `modern-weights.jpg` | A row of kettlebells | Heidi Erickson | https://unsplash.com/photos/a-row-of-kettles-lined-up-in-a-gym-CPSjcuuV8E8 |
| `modern-detail.jpg` | A hand in a cloud of lifting chalk | Herbert Goetsch | https://unsplash.com/photos/time-lapse-photography-of-persons-hand-with-powder-jybQOCm2jXo |
| `luxury-hero.jpg` | A bedroom with a low wooden bed | Clay Banks | https://unsplash.com/photos/modern-bedroom-with-bed-pillows-and-warm-brown-wall-9MbWyxGzvD0 |
| `luxury-kitchen.jpg` | A pale kitchen with a stone island | Shoham Avisrur | https://unsplash.com/photos/modern-kitchen-with-island-and-bar-stools-Kskxj4M8jmI |
| `luxury-detail.jpg` | A ceramic vase on a black side table | Taru Goyal | https://unsplash.com/photos/a-vase-with-a-flower-in-it-sitting-on-a-table-GoqQtIumXIU |
| `luxury-material.jpg` | A pale veined stone surface | Juliette Páez Tobar | https://unsplash.com/photos/a-close-up-of-a-white-marble-wall-5qVbUJW358M |
| `christmas-hero.jpg` | Wrapped gifts with red baubles | Mel Poole | https://unsplash.com/photos/gift-boxes-with-red-baubles-on-top-LUPXhXj2ip0 |
| `christmas-gifts.jpg` | Wrapped gifts under a tree | Oxana Melis | https://unsplash.com/photos/a-bunch-of-wrapped-presents-under-a-christmas-tree-BaK7_8xaYjo |
| `christmas-candles.jpg` | Lit candles among greenery | Julian Zwengel | https://unsplash.com/photos/four-lit-candles-with-bokeh-lights-in-background-ljSn2akh4Pw |

### How they were checked, and the limits of that check

- **License status.** For each picture, Unsplash's own record was read on 2 December 2026 and showed it as a free picture under the Unsplash License, not part of the paid "Unsplash+" collection. Unsplash can change a picture's status later, and a photographer can remove a picture. Unsplash describes its license as irrevocable, so use that began under it may continue, but re-check the page before reusing a picture somewhere new.
- **People.** No picture shows a face. `modern-detail.jpg` shows one hand and forearm.
- **Logos.** Each picture was looked at for readable brand names. `modern-weights.jpg` shows weight markings only ("20 LB / 9.1 KG"). `essential-cafe.jpg` shows a notebook with the word "HELLO" on it, which is a word, not a brand. `modern-hero.jpg` has raised lettering on the weights that is out of focus and cannot be read.
- **Artworks.** None shows a painting, print or other artwork as its subject. `luxury-kitchen.jpg` has small decorative objects on a shelf in the background.
- **Rejected.** Two candidates were downloaded and then not used: a gym picture whose equipment carried a readable brand name, and a living room that turned out to be a computer rendering rather than a photograph.
- **The limit.** This was a careful look at each picture, at up to 1600 pixels wide. It is not a legal clearance, and a very small mark could have been missed. If a picture ever worries you, replace it (MAINTENANCE.md, "Photographs in the examples").

Credit is not required, but you may add it. A line such as "Photographs in the theme examples: Unsplash" on the site would be a courtesy.

## Indirect dependencies

The packages above bring in other packages (309 folders in `node_modules/` at the time of writing). Each carries its own license file. To list every package and license:

```powershell
npx license-checker --summary
```

That command downloads a small free tool the first time it runs. It is optional.

One worth naming: `sharp` uses the libvips image library, whose prebuilt files are licensed LGPL-3.0-or-later. It runs only on the build machine and server, is not modified, and no part of it is sent to visitors.

## External services

These are services, not software in this project. Each has its own terms that you accept when you create your account.

| Service | Role | Required |
| --- | --- | --- |
| GitHub | Code hosting | Recommended |
| Netlify | Website hosting, form inbox and notification emails | In use (free plan). Replaceable (see DEPLOYMENT.md) |
| Vercel | Website hosting | An alternative, not used |
| Resend | Emails each order and question to you | Optional where the host keeps files, required on Vercel (see DEPLOYMENT.md). Replaceable: one function in `src/lib/mailer.ts` |
| Unsplash | Source of the 14 example photographs | Not used by the running site. The pictures are stored in this project |
| Stripe | Hosted checkout for deposits and payments | Optional. Switched off until you add keys |
| Your domain registrar | Your web address | Yes |

## Keeping this file current

After adding, removing or upgrading a package, update the tables above. `npm ls --depth=0` prints the installed versions.
