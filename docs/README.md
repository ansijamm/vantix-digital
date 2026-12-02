# Vantlix Digital website — project overview

This is the complete source code of the Vantlix Digital website. It is a standard Next.js project. Nothing in it depends on Claude Code, on a particular developer or on a proprietary website builder: anyone who knows React can open this folder and continue the work.

## Documents

| Document | What it covers |
| --- | --- |
| [OWNERSHIP.md](OWNERSHIP.md) | Who owns what: accounts, assets, dependencies, what is still to set up |
| [DEPLOYMENT.md](DEPLOYMENT.md) | GitHub, Vercel, domain, moving to another host |
| [ENVIRONMENT.md](ENVIRONMENT.md) | Environment variables |
| [MAINTENANCE.md](MAINTENANCE.md) | Editing content, themes, prices, founders, branding, inquiries, backups |
| [PRICING.md](PRICING.md) | Market research with sources, recommended prices, growth ideas |
| [PAYMENTS.md](PAYMENTS.md) | Provider comparison, recommendation, test-mode setup |
| [SECURITY.md](SECURITY.md) | Protections, tests performed, unresolved risks, maintenance |
| [BRAND.md](BRAND.md) | Logo system, colors, typography, usage rules |
| [LICENSES.md](LICENSES.md) | Third-party software and font licenses |

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home: hero, about, the studio and its two founders, services, themes, portfolio, process, standards, questions, contact |
| `/themes` | The store: the four themes, with a comparison table and starting prices |
| `/themes/<name>` | One theme, with a live example visitors can scroll and use |
| `/start` | The project builder: six steps and a live price estimate |
| `/work/<name>` | Portfolio pages (currently demonstration concepts, labelled as such) |
| `/privacy` | Privacy notice. A plain-language draft to review before launch |
| `/brand` | The logo system for review. Not in the menu, hidden from search engines |
| `/pay/<link>` | Payment page for a signed link. Switched off until Stripe keys are added |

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

Exact versions are recorded in `package.json` and locked in `package-lock.json`. Email (Resend) and payments (Stripe) are called directly over HTTPS, without adding their software packages.

## Requirements

- **Node.js 20.9 or newer** (installed on this PC: 26.14 LTS). Download: https://nodejs.org
- **Git** (installed on this PC: 2.56). Download: https://git-scm.com

## Run the website on your computer

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. The page reloads by itself when you save a file. Press `Ctrl + C` in the terminal to stop.

While developing, form submissions are saved in the `.data/` folder instead of being emailed, so no email account is needed to test. Notes marked "Needs your input" appear on the founder profiles in development only.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Run the production build (run `npm run build` first) |
| `npm run lint` | Check the code for mistakes |
| `npm run typecheck` | Check TypeScript types |
| `npm run test:payments` | Self-check of the payment security code |
| `npm run brand` | Regenerate the logo SVG files in `public/brand/` |
| `npm run brand:png` | Regenerate the PNG icons and transparent PNG logos |
| `npm run pay-link -- --ref … --amount … --label "…"` | Create a signed payment link (see PAYMENTS.md) |

Before publishing a change, run `npm run lint`, `npm run typecheck` and `npm run build`. All three should finish without errors.

## Folder map

```
vantlix-digital/
├─ docs/                      Documentation (you are here)
├─ public/brand/              Logo files, icons, PNG exports
├─ scripts/                   Logo generator, PNG export, payment link, payment self-check
├─ src/
│  ├─ app/                    Pages and routes
│  │  ├─ layout.tsx           Shared page shell, fonts, SEO metadata
│  │  ├─ page.tsx             Home page (order of the sections)
│  │  ├─ globals.css          Colors, fonts and shared styles
│  │  ├─ themes/, start/, work/, brand/, pay/
│  │  └─ api/                 Server routes: contact, project-request, checkout, stripe/webhook
│  ├─ components/
│  │  ├─ layout/              Header, footer, smooth scroll, page transitions
│  │  ├─ sections/            One file per home page section
│  │  ├─ themes/              Theme cards, preview frame, the four live examples
│  │  ├─ builder/             The project builder
│  │  ├─ three/               3D emblem
│  │  ├─ work/, contact/, ui/
│  ├─ content/                ALL TEXT, LISTS AND PRICES — edit these to change the site
│  ├─ lib/                    Estimate calculator, form rules, email, payments, security helpers
│  └─ proxy.ts                Content Security Policy for every page
├─ .env.example               Template for environment variables
├─ next.config.ts             Next.js settings and security headers
└─ package.json               Dependencies and commands
```

## Where to change things

| To change | Edit |
| --- | --- |
| Business name, email, phone, Instagram, Discord, menu | `src/content/site.ts` |
| **Prices, add-ons, payment terms** | `src/content/pricing.ts` (the only place prices live) |
| The four themes | `src/content/themes.ts` |
| Founders, story, approach | `src/content/studio.ts` |
| Hero, About and Contact wording | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| Portfolio projects | `src/content/projects.ts` |
| Process stages, standards | `src/content/process.ts`, `src/content/values.ts` |
| Questions and answers | `src/components/sections/Faq.tsx` |
| Colors and fonts | `src/app/globals.css` (top of the file), `src/app/layout.tsx` (fonts) |
| Logo and icons | `public/brand/` (see BRAND.md) |

Step-by-step instructions are in [MAINTENANCE.md](MAINTENANCE.md).

## Waiting on the owners

- Payment terms are still a recommendation ([PAYMENTS.md](PAYMENTS.md)). Theme prices were chosen on 1 December 2026.
- Optional: founder portrait photos and a line in each founder's own words.
- Confirm the Instagram handle spelling (`@vantix.digitals`).
- Review the logo system at `/brand`.
- Create the accounts in [OWNERSHIP.md](OWNERSHIP.md) when ready to launch.
- Decide on analytics. None is installed.
- Have the privacy page (`/privacy`) reviewed before launch.
- Put the code on GitHub: create the private repository and send its address (see DEPLOYMENT.md, step 2).
- Testimonials appear on the site only when real ones are added to `src/content/testimonials.ts`.
