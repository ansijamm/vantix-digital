# Vantix Digital website — project overview

This is the complete source code of the Vantix Digital website. It is a standard Next.js project. Nothing in it depends on Claude Code, on a particular developer or on a proprietary website builder: anyone who knows React can open this folder and continue the work.

## Documents

| Document | What it covers |
| --- | --- |
| [OWNERSHIP.md](OWNERSHIP.md) | Who owns what: accounts, assets, dependencies, what is still to set up |
| [DEPLOYMENT.md](DEPLOYMENT.md) | GitHub, Vercel, domain, moving to another host |
| [ENVIRONMENT.md](ENVIRONMENT.md) | Environment variables |
| [MAINTENANCE.md](MAINTENANCE.md) | Editing content, themes, prices, founders, branding, reading orders and questions, backups |
| [PRICING.md](PRICING.md) | Market research with sources, recommended prices, growth ideas |
| [PAYMENTS.md](PAYMENTS.md) | Provider comparison, recommendation, test-mode setup |
| [SECURITY.md](SECURITY.md) | Protections, tests performed, unresolved risks, maintenance |
| [BRAND.md](BRAND.md) | Logo system, colors, typography, usage rules |
| [LICENSES.md](LICENSES.md) | Third-party software, fonts and photographs: sources and licenses |

## The two main actions

Every page offers the same two buttons. Their labels and addresses are set once, in `src/content/site.ts` (`cta` and `ask`).

| Button | Opens | What happens |
| --- | --- | --- |
| **Place an order** | `/start` | Six steps: website type, package and theme, size and design, options, description and references, contact details. The estimate updates as the customer chooses. Sending it saves the order on the server and emails it to you |
| **Ask a question** | `/contact` | A short form: name, email, question. Sending it saves the question on the server and emails it to you |

A customer is told "received" only when the submission was really taken: by Netlify Forms on the live site, or by the site's own server (saved, emailed, or both) anywhere else.

**The site is live at https://vantix-digital-studio.netlify.app** (Netlify, free plan, since 2 December 2026). There, orders and questions arrive in your email and in your Netlify dashboard under Forms. See DEPLOYMENT.md and MAINTENANCE.md.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home: hero, about, the studio and its two founders, services, themes, portfolio, process, standards, questions, ask a question |
| `/themes` | The store: the four themes, with a comparison table and starting prices |
| `/themes/<name>` | One theme, with a live example website visitors can scroll and use |
| `/themes/<name>/live` | The same example at the full size of the screen |
| `/start` | Place an order: six steps and a live price estimate |
| `/contact` | Ask a question. `/contact?about=<theme>` starts the message with that theme's name |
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

Orders and questions are always saved in the `.data/` folder (and emailed too, once email is set up), so no email account is needed to test. Read them with `npm run inbox`. Notes marked "Needs your input" appear on the founder profiles in development only.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Run the production build (run `npm run build` first) |
| `npm run lint` | Check the code for mistakes |
| `npm run typecheck` | Check TypeScript types |
| `npm run inbox` | List the orders and questions saved by the website. `npm run inbox -- <reference>` shows one in full |
| `npm run test:payments` | Self-check of the payment security code |
| `npm run brand` | Regenerate the logo SVG files in `public/brand/` |
| `npm run brand:png` | Regenerate the PNG icons and transparent PNG logos |
| `npm run pay-link -- --ref … --amount … --label "…"` | Create a signed payment link (see PAYMENTS.md) |

Before publishing a change, run `npm run lint`, `npm run typecheck` and `npm run build`. All three should finish without errors.

## Folder map

```
vantix-digital/
├─ docs/                      Documentation (you are here)
├─ .data/                     Orders and questions saved by the website (private, never in Git)
├─ public/brand/              Logo files, icons, PNG exports
├─ public/themes/             Photographs used in the four example websites (see LICENSES.md)
├─ scripts/                   Logo generator, PNG export, photo optimizer, inbox reader, payment link, payment self-check
├─ src/
│  ├─ app/                    Pages and routes
│  │  ├─ layout.tsx           Shared page shell, fonts, SEO metadata
│  │  ├─ page.tsx             Home page (order of the sections)
│  │  ├─ globals.css          Colors, fonts and shared styles
│  │  ├─ themes/, start/, contact/, work/, brand/, pay/
│  │  └─ api/                 Server routes: contact, project-request, checkout, stripe/webhook
│  ├─ components/
│  │  ├─ layout/              Header, footer, smooth scroll, page transitions
│  │  ├─ sections/            One file per home page section
│  │  ├─ themes/              Theme cards, preview frame, full-screen view
│  │  │  └─ demos/            The four example websites, their fonts and shared parts
│  │  ├─ builder/             The order process
│  │  ├─ three/               3D emblem
│  │  ├─ work/, contact/, ui/
│  ├─ content/                ALL TEXT, LISTS AND PRICES — edit these to change the site
│  ├─ lib/                    Estimate calculator, form rules, saving (store.ts), email (mailer.ts), payments, security helpers
│  └─ proxy.ts                Content Security Policy for every page
├─ .env.example               Template for environment variables
├─ next.config.ts             Next.js settings and security headers
└─ package.json               Dependencies and commands
```

## Where to change things

| To change | Edit |
| --- | --- |
| Business name, email, phone, Instagram, Discord, menu, the two main buttons | `src/content/site.ts` |
| **Prices, add-ons, payment terms** | `src/content/pricing.ts` (the only place prices live) |
| The four themes (names, descriptions, what is included) | `src/content/themes.ts` |
| The four example websites | `src/components/themes/demos/` (see MAINTENANCE.md) |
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
- Review the logo system at `/brand`.
- Check the Spam list in Netlify Forms now and then. (Email alerts are proven: both test emails arrived on 2 December 2026.)
- Turn on two-factor sign-in for your Netlify and GitHub accounts.
- Decide about the "Powered by Netlify" badge (SECURITY.md, "The Netlify badge").
- Delete the submissions labelled "TEST" from Netlify Forms when you have seen them.
- Optional: your own domain name (yearly fee at a registrar).
- Stripe account, only when you want online payments ([OWNERSHIP.md](OWNERSHIP.md), [PAYMENTS.md](PAYMENTS.md)).
- Decide on analytics. None is installed.
- Have the privacy page (`/privacy`) reviewed before launch.
- GitHub: done on 2 December 2026 (private repository `ansijamm/vantix-digital`). Remaining: turn on two-factor authentication for that account.
- Testimonials appear on the site only when real ones are added to `src/content/testimonials.ts`.
