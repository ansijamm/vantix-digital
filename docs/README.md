# Vantlix Digital website — project overview

This is the complete source code of the Vantlix Digital website. It is a standard Next.js project. Nothing in it depends on Claude Code, on a particular developer or on a proprietary website builder: anyone who knows React can open this folder and continue the work.

## What is in the site

| Section | Where it lives | Notes |
| --- | --- | --- |
| Hero | `src/components/sections/Hero.tsx` | Headline, 3D metallic V emblem, oversized VANTLIX type |
| About | `src/components/sections/About.tsx` | Statement that lights up as you scroll |
| Services | `src/components/sections/Services.tsx` | Six services in an expanding list |
| Work | `src/components/sections/Work.tsx` | Portfolio cards, each opens `/work/<name>` |
| Process | `src/components/sections/Process.tsx` | Five stages driven by scroll |
| Why Vantlix | `src/components/sections/Why.tsx` | Four standards |
| Contact | `src/components/sections/Contact.tsx` | Project inquiry form |
| Footer | `src/components/layout/Footer.tsx` | Logo, navigation, email, social links |

The four portfolio entries are **demonstration concepts**, labelled as such on the site. Replace them with real projects when you have them (see [MAINTENANCE.md](MAINTENANCE.md)).

## Technology

| Purpose | Tool | Version installed |
| --- | --- | --- |
| Framework | Next.js (App Router) | 16.4 |
| UI library | React | 19.3 |
| Language | TypeScript | 6.0 |
| Styling | Tailwind CSS | 4.3 |
| Component animation | Framer Motion (`framer-motion`) | 14 |
| Scroll animation | GSAP + ScrollTrigger | 3.15 |
| Smooth scrolling | Lenis | 1.3 |
| 3D | three.js + React Three Fiber | 0.187 / 9.8 |

Exact versions are recorded in `package.json` and locked in `package-lock.json`.

## Requirements

- **Node.js 20.9 or newer** (installed on this PC: 26.14 LTS). Download: https://nodejs.org
- **Git** (installed on this PC: 2.56). Download: https://git-scm.com

## Run the website on your computer

Open a terminal in the project folder and run:

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. The page reloads by itself when you save a file. Press `Ctrl + C` in the terminal to stop.

To test the inquiry form locally you do not need an email account: while developing, submissions are saved to `.data/inquiries.jsonl`. To send real emails locally, copy `.env.example` to `.env.local` and fill it in (see [ENVIRONMENT.md](ENVIRONMENT.md)).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `.next/` |
| `npm run start` | Run the production build (run `npm run build` first) |
| `npm run lint` | Check the code for mistakes |
| `npm run typecheck` | Check TypeScript types |
| `npm run brand` | Regenerate the logo SVG files in `public/brand/` |
| `npm run brand:png` | Regenerate the PNG icons from the SVG files |

Before publishing a change, run `npm run lint`, `npm run typecheck` and `npm run build`. All three should finish without errors.

## Folder map

```
vantlix-digital/
├─ docs/                    Documentation (you are here)
├─ public/
│  └─ brand/                Logo, emblem, favicon and social images
├─ scripts/
│  ├─ generate-brand.mjs    Draws the logo SVG files
│  └─ export-brand-png.mjs  Exports PNG icons from the SVG files
├─ src/
│  ├─ app/                  Pages and routes
│  │  ├─ layout.tsx         Shared page shell, fonts, SEO metadata
│  │  ├─ page.tsx           Home page (order of the sections)
│  │  ├─ globals.css        Colors, fonts and shared styles
│  │  ├─ work/[slug]/       Portfolio detail pages
│  │  ├─ api/contact/       Server route that receives the inquiry form
│  │  ├─ sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx
│  │  └─ not-found.tsx      404 page
│  ├─ components/
│  │  ├─ layout/            Header, footer, smooth scroll, page transitions
│  │  ├─ sections/          One file per home page section
│  │  ├─ three/             3D emblem
│  │  ├─ work/              Portfolio cards and artwork
│  │  ├─ contact/           Inquiry form
│  │  └─ ui/                Buttons, headings, reveal animation
│  ├─ content/              ALL TEXT AND LISTS — edit these to change the site
│  └─ lib/                  Form rules, email delivery, rate limit, helpers
├─ .env.example             Template for environment variables
├─ next.config.ts           Next.js settings and security headers
└─ package.json             Dependencies and commands
```

## Where to change things

Almost every routine change is made in `src/content/`:

| To change | Edit |
| --- | --- |
| Business name, email, navigation, social links | `src/content/site.ts` |
| Hero, About and Contact wording | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| Portfolio projects | `src/content/projects.ts` |
| Process stages | `src/content/process.ts` |
| "Why Vantlix" points | `src/content/values.ts` |
| Colors and fonts | `src/app/globals.css` (top of the file) and `src/app/layout.tsx` (fonts) |
| Logo and icons | `public/brand/` |

Step-by-step instructions are in [MAINTENANCE.md](MAINTENANCE.md).

## What has been built in, and what has not

Built in:

- Responsive layouts for mobile, tablet and desktop
- Mobile navigation with keyboard support
- Working inquiry form with validation in the browser and on the server
- Spam protection: hidden honeypot field, minimum fill time, rate limit, same-origin check
- SEO: page titles, descriptions, canonical addresses, Open Graph image, `sitemap.xml`, `robots.txt`, structured data
- Accessibility: skip link, labelled form fields, visible focus styles, landmarks, reduced-motion support
- Security headers (see `next.config.ts`)

Deliberately not included (each needs your decision first):

- **Analytics.** None is installed. See "Adding analytics" in [MAINTENANCE.md](MAINTENANCE.md).
- **Cookie banner.** Not needed: the site sets no cookies and loads nothing from third parties.
- **Privacy policy page.** Recommended once the form is live. The wording is a legal decision for the business.
- **Social links.** The footer shows them automatically once you add them to `src/content/site.ts`.
