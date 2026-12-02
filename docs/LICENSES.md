# Third-party licenses

This file lists the third-party software and fonts the website uses. Versions and license names were read from the installed packages on 1 December 2026.

Your own code, text, logo and artwork are **not** covered by any of these licenses. They belong to Vantlix Digital.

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
| `sharp` (installed with Next.js) | 0.35.6 | Apache-2.0 | Image processing, PNG icon export |

No package was added for the theme store, the project builder, uploads, payments or the security policy. Those features use what Node.js and Next.js already provide and call Resend and Stripe directly over HTTPS.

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

The fonts are downloaded once at build time by Next.js (`next/font`) and then served from your own website. Visitors' browsers make no requests to Google. The Open Font License allows free commercial use; the fonts may not be sold on their own.

The logo does **not** use any font. Every letter of the VANTLIX DIGITAL wordmark is drawn as a shape in `scripts/generate-brand.mjs`, so the logo carries no font license.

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
| Vercel | Website hosting | Recommended, replaceable (see DEPLOYMENT.md) |
| Resend | Sends inquiry and project request emails | Needed for the forms, replaceable (one function in `src/lib/mailer.ts`) |
| Stripe | Hosted checkout for deposits and payments | Optional. Switched off until you add keys |
| Your domain registrar | Your web address | Yes |

## Keeping this file current

After adding, removing or upgrading a package, update the tables above. `npm ls --depth=0` prints the installed versions.
