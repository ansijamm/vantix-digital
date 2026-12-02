# Ownership

**Everything in this project belongs to Vantix Digital.** This document records what exists, who controls it and what is still to be set up.

Last updated: 2 December 2026.

## 1. Source code and files

| Item | Location | Owner | Status |
| --- | --- | --- | --- |
| Complete website source code | This folder: `C:\Users\spect\Projects\vantlix-digital` | Vantix Digital | On your computer |
| Version history | The `.git` folder inside this project | Vantix Digital | Local Git repository, every change committed |
| Online copy of the code | Private GitHub repository `ansijamm/vantix-digital`: https://github.com/ansijamm/vantix-digital | Vantix Digital, in **your** GitHub account | Created and uploaded 2 December 2026. Private: only you can see it. Customer data (`.data`) and keys (`.env.local`) are not in it, on purpose |
| Customers' orders and questions | **On the live site: in your Netlify account**, under Forms, and in the notification emails. (On your own computer: the `.data` folder, private, not in Git) | Vantix Digital, holding customers' personal details | Netlify is the only place the live submissions are kept. Download them as CSV now and then (MAINTENANCE.md) |
| Photographs in the four example websites | `public/themes/` | Their photographers. Used under the free Unsplash License | 14 pictures, sources recorded in [LICENSES.md](LICENSES.md) |

The folder is still named `vantlix-digital`, from before the spelling of the name was corrected. Renaming it is safe and optional: close any program using it, rename the folder, and nothing inside needs to change.

Besides this folder and that GitHub repository, there is no other copy of this website anywhere. Nothing is stored in an account controlled by Claude, Anthropic or any third party.

## 2. Accounts

All accounts must be registered by you, with your own email address and your own password. No account has been created on your behalf.

| Service | Purpose | Must be owned by | Status | Cost to expect |
| --- | --- | --- | --- | --- |
| GitHub | Stores the code and its history online | You | **In use.** Account `ansijamm`, which you signed in to yourself. Turn on two-factor authentication if it is not on yet | Free plan is enough |
| **Netlify** | Hosts the website, keeps orders and questions (Netlify Forms) and emails them to you | You | **In use since 2 December 2026.** Free plan, team "Spect Uchiha's team", which you signed up for yourself. Site: https://vantix-digital-studio.netlify.app. Turn on two-factor sign-in | $0. 300 credits a month; the site is paused if they run out (see DEPLOYMENT.md) |
| Vercel | An alternative host | You | Not used. Its free plan is limited to personal or non-commercial use by its terms | $20 a month for the paid plan when checked on 2 December 2026 |
| Domain registrar (your choice) | Your web address | You | Domain not purchased yet | Yearly fee, varies by registrar and ending |
| Resend | Emails each order and question to you on hosts other than Netlify | You | Not created, and not needed while the site is on Netlify | Has a free allowance. Check current limits |
| Stripe | Takes deposits and payments on its own checkout page | You | Not created yet. Payments are switched off | No monthly fee. About 2.9% + 30 cents per card payment (see PAYMENTS.md) |
| Analytics (optional) | Visitor statistics | You | Not installed, awaiting your decision | Depends on the provider |

Prices and plan limits change. Confirm them on each provider's website before you sign up.

**Rules for accounts**

- Use an email address you control long-term for every account.
- Turn on two-factor authentication on GitHub, Vercel and your registrar.
- Never give anyone your password. If a developer needs access, invite them as a collaborator. You can then remove them at any time.
- Keep the domain at a registrar account that is yours alone. The domain is the single most important asset.

## 3. Secrets

| Secret | Where it must live | Where it must never be |
| --- | --- | --- |
| `RESEND_API_KEY` | Vercel environment variables, and `.env.local` on your computer | In Git, in chat messages, in screenshots |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | The same two places | The same |
| `PAYMENT_LINK_SECRET` | The same two places | The same |

`.env.local` is listed in `.gitignore`, so Git ignores it. Only `.env.example` (which contains no secrets) is committed.

## 4. Design and brand assets

| Asset | Location | Origin | Owner |
| --- | --- | --- | --- |
| V emblem, VANTIX DIGITAL wordmark, logo lockups, favicon, avatar | `public/brand/` | Original work, drawn for this project from geometry in `scripts/generate-brand.mjs` | Vantix Digital |
| Portfolio illustrations | Drawn in code: `src/components/work/ConceptArt.tsx` | Original work | Vantix Digital |
| Icons in "Why Vantix" | Drawn in code: `src/components/sections/Why.tsx` | Original work | Vantix Digital |
| Social sharing image | Generated at build time: `src/app/opengraph-image.tsx` | Original work | Vantix Digital |
| All website text | `src/content/` | Written for this project | Vantix Digital |

No stock photos, purchased templates, icon packs or third-party illustrations are used.

Notes you should know:

- **The logo is original.** There was no earlier official logo. The emblem ("the Wing") and wordmark were designed for this project and chosen by the owner from three directions on 1 December 2026. Review them at `/brand`; the full system is described in [BRAND.md](BRAND.md).
- **Trademark.** No trademark search or registration has been done for the name or the emblem. If the brand matters commercially, have a trademark professional check it in the countries where you trade.
- **Sample names.** The portfolio concepts (Aurelle, Stratum, Solace, Kiln) and the businesses in the four theme examples (Maple Street Bakery, Northpeak, Maison Verre, The Winter Atelier) are invented. They were not checked against existing businesses. Each is labelled as a concept or as sample content on the site.
- **Business facts on the site.** Only what the owners confirmed is published: the two co-founders' names and titles (Abdullah Adel, Co-Founder and Website Creator; Giovanni Stanley, Co-Founder and Business Partner), what each of them does, how they work with clients, and the contact details. All of it was confirmed by the owner on 1 December 2026 and is recorded in `src/content/studio.ts`.

## 5. Third-party software

The site is built with open-source packages plus GSAP, which is free to use but has its own license. The full list with licenses is in [LICENSES.md](LICENSES.md). None of them gives a third party any right over your code, content or brand.

Fonts (Geist, Geist Mono, Instrument Serif) are open-licensed. They are downloaded once when the site is built and then served from your own website.

## 6. Tools installed on this computer

During setup these were installed with winget (Microsoft's package manager) from their official publishers:

| Tool | Version | Publisher | License |
| --- | --- | --- | --- |
| Node.js LTS | 26.14.0 | OpenJS / Node.js Foundation (nodejs.org) | MIT |
| Git for Windows | 2.56.1 | The Git Development Community (gitforwindows.org) | GPL-2.0 |

Both are free. To remove them: Windows Settings → Apps → Installed apps.

## 7. Independence checklist

You can do all of the following without Claude Code or any particular developer:

- [x] Open and edit every file (plain text code, standard formats)
- [x] Run the site locally: `npm install`, then `npm run dev`
- [x] Build it: `npm run build`
- [x] Track and undo changes with Git
- [x] Push to your own GitHub repository (done 2 December 2026; from now on: `git push`)
- [x] Deploy from your own hosting account (Netlify, done 2 December 2026; every `git push` publishes)
- [ ] Move to another host at any time (DEPLOYMENT.md, "Moving to another host")
- [x] Hire any React / Next.js developer to continue: the stack is mainstream and documented

## 8. Handover summary

| Question | Answer |
| --- | --- |
| Who owns the code? | Vantix Digital |
| Who owns the design and logo? | Vantix Digital |
| Does anyone else hold a copy? | No |
| Does anything stop working if Claude Code is never used again? | No |
| Are there recurring costs today? | None yet. Hosting, domain and email delivery start when you create those accounts |
