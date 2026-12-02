# Maintenance

How to change and look after the website. No programming experience is needed for the content changes; they are edits to clearly labelled text files.

**The safe routine for every change**

1. `npm run dev` and look at the change at http://localhost:3000
2. `npm run build` to confirm nothing is broken
3. Commit and push (see "Deploying updates" below)

A text editor such as Visual Studio Code (free) makes these files easier to read.

---

## Editing website content

All wording lives in `src/content/`. Text is written between quotation marks. Keep the quotation marks and commas exactly as they are and change only the words.

| What | File |
| --- | --- |
| Business name, public email, phone, Instagram, Discord, menu links | `src/content/site.ts` |
| Prices, add-ons, payment terms | `src/content/pricing.ts` |
| The four themes | `src/content/themes.ts` |
| Founders and studio story | `src/content/studio.ts` |
| Hero headline and buttons, About statement, intro lines, contact text | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| Portfolio | `src/content/projects.ts` |
| Process stages | `src/content/process.ts` |
| "Why Vantix" points | `src/content/values.ts` |

Section headlines (for example "Held to a higher standard.") are in the section files under `src/components/sections/`, near the top of each file, in the `title=` part.

### Changing the contact email

Edit `email` in `src/content/site.ts`. It updates the contact section, the footer, the mobile menu and the form's fallback message. The inbox that **receives form submissions** is separate: it is the `CONTACT_TO_EMAIL` environment variable.

### Adding social links

In `src/content/site.ts`, fill in the `social` list:

```ts
social: [
  { label: "Instagram", href: "https://www.instagram.com/your-handle" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/your-page" },
],
```

The footer shows the list automatically. While it is empty, the block is hidden.

---

## Adding a portfolio project

Open `src/content/projects.ts`. Each project is one block between `{` and `}`. Copy an existing block, paste it where you want it in the list (the order in the file is the order on the site) and edit it:

```ts
{
  slug: "client-name",                 // address becomes /work/client-name
  title: "Client Name",
  category: "Ecommerce website",
  summary: "One or two sentences shown on the card.",
  brief: "A short paragraph about the goal of the project.",
  approach: ["First point", "Second point", "Third point"],
  scope: ["Website Design", "Website Development"],
  concept: false,                       // false = real client work
  art: { style: "rings", accent: "#cdb78a", background: "#0d0c0a" },
  image: "/work/client-name.jpg",       // optional screenshot
},
```

Rules:

- `slug` must be unique, lowercase, with hyphens instead of spaces.
- `concept: true` shows the "Concept" tag and the "fictional brand" notice. Use `false` only for real projects, and only publish client work with the client's permission.
- **Using a screenshot:** save the image in `public/work/` (create the folder), ideally 1600 × 1200 pixels, JPG or WebP, under 400 KB. Set `image` to its path. The screenshot then replaces the generated artwork.
- **Without a screenshot:** leave `image` out. `art.style` chooses the illustration (`"rings"`, `"planes"`, `"arcs"` or `"orbit"`), `accent` its color and `background` its backdrop.

To remove a project, delete its whole block. The home page, the project pages and the sitemap update themselves.

When your first real projects are in, also update the section intro `workIntro` in `src/content/home.ts`, which currently says the entries are concepts, and the headline in `src/components/sections/Work.tsx`.

---

## Updating services

Open `src/content/services.ts`. Each service has a `title`, a one-line `summary`, a longer `detail` and a list of `deliverables`. Edit, reorder, add or remove blocks. Give each a unique `id` (lowercase, hyphens).

The list also feeds the "What do you need?" choices in the inquiry form and the moving band of words under the hero, so there is nothing else to update.

---

## Changing images and branding

### Logo files

Every logo on the site is a file in `public/brand/`. Replace a file with a new one **of the same name** and the site uses it. The full list, the naming pattern and the usage rules are in [BRAND.md](BRAND.md). The files the website itself loads are:

| File | Used for |
| --- | --- |
| `vantix-digital-logo-horizontal-silver.svg` | Header and footer |
| `vantix-digital-logo-stacked-silver.svg` | Page transition, social sharing image |
| `vantix-digital-emblem-silver.svg` | Hero, before the 3D version loads |
| `vantix-digital-emblem-white.svg` | **Shape of the 3D emblem** |
| `vantix-digital-wordmark-white.svg` | The oversized type in the hero and footer (wide screens) |
| `vantix-digital-wordmark-stacked-white.svg` | The same, on phones |
| `vantix-digital-favicon.svg`, `favicon-48.png` | Browser tab icon |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Phone home-screen icons |

Things to know when replacing them:

- **3D emblem.** It is built from `vantix-digital-emblem-white.svg`. A replacement must be drawn with filled shapes (paths), not strokes, text or embedded images.
- **Oversized type.** The two wordmark files are used as stencils, so only their shape matters, not their colors. If a new wordmark has different proportions, update `--wordmark-ratio` and `--wordmark-stacked-ratio` near the top of `src/app/globals.css` to each file's width divided by its height.
- **PNG files.** After changing any SVG, run `npm run brand:png` to regenerate the icons and the transparent PNG copies in `public/brand/png/`.

### Adjusting the current logo

The current logo is drawn by `scripts/generate-brand.mjs`. The numbers in the `wing` function control the emblem (arm thickness, slope, how thick the wings are). `SLANT` and the three `glyphs(...)` weights control the lettering, and the `FINISHES` block controls the four color finishes. After editing, run:

```powershell
npm run brand
```

```powershell
npm run brand:png
```

If a designer supplies finished files instead, put them in `public/brand/` and do not run `npm run brand` again, because it would overwrite them.

### Colors and fonts

- **Colors:** the block marked "Brand tokens" at the top of `src/app/globals.css`.
- **Fonts:** the three font lines near the top of `src/app/layout.tsx`. Any Google Font can be used the same way.

Brand reference: [BRAND.md](BRAND.md).

---

## Founder profiles and the studio text

Open `src/content/studio.ts`.

- Each founder has a `name`, `role`, a short `bio`, a list called `onYourProject` (what they do for a client), `focus` tags and a `talkTo` line. Only put confirmed facts in these fields: they are published.
- `needsInput` is a to-do list of what is still missing. It is shown on the page in development only, never on the live site. Delete an item once you have filled it in.
- To add a portrait, save the photo in `public/team/` (square, at least 400 pixels) and set `photo: "/team/your-file.jpg"`. Without a photo the profile shows initials.
- `studio.story` and `studio.vision` are the two paragraphs above the profiles. `studio.howWeWork` holds the three promises under them (reply time, working remotely, direct contact). Change a promise only if you will keep it.

Phone, Instagram and Discord are in `src/content/site.ts` under `contact`. They appear in the contact section and the footer.

---

## Testimonials

Open `src/content/testimonials.ts`. The list is empty, and while it is empty no testimonial section appears on the site. When a real client gives you a quote and permission to use it, add it there (the file shows the format) and the section appears on the home page by itself. Never add an invented one.

---

## Privacy page

The page at `/privacy` (file `src/app/privacy/page.tsx`) describes what the website does with information today. It is a plain-language draft. Have it reviewed before launch, and update it whenever you add analytics, another form or a new outside service.

---

## Animation settings

| Effect | Where to change or remove it |
| --- | --- |
| Opening curtain with the logo (first page of a visit) | `.intro-curtain` rules near the top of `src/app/globals.css`. To switch it off, delete the `<div className="intro-curtain">` block in `src/app/layout.tsx` |
| Soft light that follows the cursor | `CursorLight` in `src/components/layout/Ambient.tsx`. Remove it from `Providers.tsx` to switch it off |
| Progress line at the top of the window | `ScrollProgress` in the same file |
| Headings that rise from behind an edge | `RevealMask` in `src/components/ui/Reveal.tsx` |
| Button labels that lean toward the cursor | `useMagnet` in `src/components/ui/Button.tsx` |
| Theme pictures that scroll on hover | `ThemeThumb` in `src/components/themes/ThemeDemo.tsx` |
| Moving reflections on the 3D emblem | the `environmentRotation` line in `src/components/three/EmblemScene.tsx` |
| Order process: steps sliding in, total counting up | `ProjectBuilder.tsx` (`AnimatePresence` and `AnimatedPrice`) |

Every effect is switched off or reduced automatically for visitors whose device asks for reduced motion.

---

## The four themes

Open `src/content/themes.ts`. There are exactly four themes. Adding a fifth is a business decision, not a routine edit.

- Change a theme's name, tagline, summary, "best for" list, included items or comparison text there.
- **Retiring the Christmas theme after the season:** change its `status` from `"available"` to `"archived"`. It disappears from the store, the home page, the order process and the sitemap, and its page shows "This seasonal edition has ended". Change it back to bring it out again next year.
### The four example websites

Each theme has a working example website that visitors can use in a frame on the theme's page, or full screen at `/themes/<name>/live`. They are in `src/components/themes/demos/`, one file per theme. Their sample text is at the top of each file.

| Theme | Example business (fictional) | What the example shows, matching the package |
| --- | --- | --- |
| Essential Studio | Maple Street Bakery | 4 pages (Home, Menu, Our story, Visit), gentle effects, a contact form |
| Modern Professional | Northpeak, a strength studio | 6 pages, interactive sections, a journal and timetable the owner edits, a contact form, one integration (newsletter sign-up) |
| Luxury Signature | Maison Verre, interior architecture | 8 pages, scroll-driven storytelling, a full-screen menu, a project index, a materials library, an enquiry form |
| Christmas Limited Edition | The Winter Atelier, a gift studio | 1 campaign page, snowfall and festive lighting, a countdown, an order inquiry form |

**Rule to keep:** an example must not show a feature its package does not include. For example, the Essential and Christmas examples have no online ordering or basket, because those packages do not include a shop. If you change what a package includes in `themes.ts` or `pricing.ts`, check its example still matches.

The forms inside the examples check what is typed but send nothing. They say so on screen ("This is an example, so nothing was sent"). That is deliberate: never make them show a fake confirmation.

### Photographs in the examples

The pictures are in `public/themes/`. Each has two files: `name.jpg` (up to 1600 pixels wide) and `name-sm.jpg` (640 pixels, used by the small pictures in the store). Their sources, photographers and license are recorded in [LICENSES.md](LICENSES.md).

To replace or add a picture:

1. Choose a picture you have the right to use. Avoid recognizable people, other companies' logos and artworks.
2. Make a folder anywhere, with one sub-folder per picture named after the file you want, and put the picture inside as `source.jpg`. Example: `my-photos\essential-hero\source.jpg`.
3. Run the optimizer. It writes both sizes into `public/themes/` and removes camera details:

```powershell
node scripts/optimize-theme-photos.mjs my-photos
```

4. Add a line for the picture to the table in `docs/LICENSES.md`.

---

## Prices

Open `src/content/pricing.ts`. **It is the only place prices live.**

- `themePricing`: starting price, pages included, price per extra page, page limit, rounds of changes and delivery time for each theme.
- `addOns`: every feature and extra service, its price, which themes include it and which cannot have it.
- `designLevels`, `timelines`: the percentage added or taken off.
- `landingPageDiscountPercent`: the reduction for a one-page site.
- `paymentTerms`: deposit share and the staged schedule.
- `customQuoteAbove`: estimates above this show "custom quote".

Change a number, run `npm run build`, deploy. The store, the comparison table, the questions section, the order process and the estimate in your email all follow. How the current prices were chosen is in [PRICING.md](PRICING.md).

---

## Reading orders and questions (on Netlify, the current host)

Every order and every question is kept by Netlify and emailed to you.

**In your email.** Each one arrives at `abduladelmailman@gmail.com` from `formresponses@netlify.com`, with a subject like:

- `New Vantix Digital Order: Jane Doe (VD-261202-67D897)`
- `New Customer Inquiry: Jane Doe (VD-261202-0A02A5)`

The email lists everything the customer entered. **Press Reply to answer the customer**: the reply is addressed to the email they typed in the form. The code in brackets is the reference the customer saw on screen.

**In your Netlify dashboard.** Sign in at https://app.netlify.com → project `vantix-digital-studio` → **Manage → Forms**. Every submission is listed there, newest first, under `order` or `question`. Click one to see every field. Reference pictures appear as links.

Things to know:

- **Check the Spam list now and then.** Netlify filters spam automatically. Something it wrongly marks as spam is still kept, but you get no email for it. In Forms, change "Show: Verified" to "Spam".
- **Delete what you no longer need,** and delete a customer's submission when they ask. Open it and use its Actions menu. This cannot be undone.
- **Download everything:** the "Download CSV" button on the Forms page. Do this now and then as your own backup. Netlify is the only place these are kept.
- **Change who gets the email:** Forms → Notifications. A new address outside your Netlify team must click Confirm in an email from Netlify before it receives anything.
- **Change the subject lines:** they are set in `src/lib/netlify-forms.ts` (the lines starting with `subject:`).
- The estimate in an order is worked out in the customer's browser on this host. It is a guide for you, never a quote. Always send a written quote.
- Reference pictures are stored by Netlify at long, unguessable links. Open only pictures you expect, and treat anything that is not a picture with suspicion.

The folder-based method below (`npm run inbox`) is what the site uses on your own computer and on any host that keeps files. It is not used on Netlify.

---

## Reading orders and questions (on your computer or a host that keeps files)

Every order ("Place an order") and every question ("Ask a question") is saved on the server the moment it is received, each in its own folder, and is also emailed to you once email is set up.

```powershell
npm run inbox
```

lists everything, newest first, with a reference such as `VD-261202-7CA443`. To read one in full:

```powershell
npm run inbox -- VD-261202-7CA443
```

Where the files are:

```
.data/
├─ orders/VD-261202-7CA443/submission.json      the order
├─ orders/VD-261202-7CA443/reference-1.jpg      the customer's reference pictures
└─ inquiries/VD-261202-09E3E3/submission.json   a question
```

- The `.data` folder is private. It is not part of the public website, visitors cannot open it, and Git ignores it. **Never commit it or share it:** it holds customers' names, email addresses and messages.
- It is **not** included in a GitHub backup, on purpose. Back it up yourself (see "Backing up and restoring").
- Times are shown in UTC (world time), not your local time.
- To delete a customer's data when they ask, delete their folder.
- To keep the files somewhere else, set `DATA_DIR` ([ENVIRONMENT.md](ENVIRONMENT.md)).
- **On Vercel nothing can be saved**, so there the emails are the record. See "Where orders and questions are kept" in [DEPLOYMENT.md](DEPLOYMENT.md).

The customer sees a confirmation with the same reference, so they can quote it to you. They see it only if the order or question was really saved or really emailed. If neither worked, they see "not received" and your email address.

---

## Orders ("Place an order")

An order from `/start` is saved under `.data/orders/` and arrives as an email titled "New order VD-…", with:

- the customer's details and the reference
- every choice they made and the estimate the server calculated
- their description, liked examples and links
- their reference pictures (attached to the email, and saved beside the order)

Reply to the email to answer the customer. **The estimate is not a quote, and nothing has been charged.** Read the order, ask what you need to, then send a written quote.

Links were typed by the customer. Look at the address before opening one.

To change the questions or steps, edit `src/components/builder/ProjectBuilder.tsx`. The rules for what is accepted are in `src/lib/project-request.ts`, and the upload limits are the `uploadRules` block at the top of that file.

**On Netlify, a field exists in three places.** If you add, remove or rename one, change all three or Netlify will drop it without warning: the form itself (`ProjectBuilder.tsx` or `InquiryForm.tsx`), the list sent to Netlify (`src/lib/netlify-forms.ts`), and the list Netlify reads when the site is published (`public/__forms.html`).

---

## Payment links

After a customer accepts your written quote:

```powershell
npm run pay-link -- --ref VD-261201-ABC123 --amount 600 --label "Deposit"
```

Send them the printed link. Setup, test mode and going live are explained in [PAYMENTS.md](PAYMENTS.md). Until Stripe keys are added, the link opens a page saying online payment is not switched on.

---

## Questions ("Ask a question")

### Where questions go

The form is on its own page, `/contact`, and at the bottom of the home page. Each valid question is saved under `.data/inquiries/` and emailed to the address in `CONTACT_TO_EMAIL` with the subject "New question VD-…". Press **Reply** in your mail program to answer the person directly: their address is set as the reply-to.

A link such as `/contact?about=luxury-signature` opens the form with the message already started ("About the Luxury Signature theme: "). The theme pages use this.

### Checking that it works

Send yourself a test after every deployment that touches a form. Then:

1. Run `npm run inbox` on the server. The test should be listed. (Not on Vercel, which cannot keep files.)
2. If email is set up and nothing arrives: check the spam folder.
3. Look at the server log (on Vercel: your project → **Logs**). Lines starting with `[inbox]` say whether each submission was saved and emailed. Lines starting with `[mail]` or `[store]` explain a failure.
4. Resend → **Emails** shows every message and its delivery status.
5. Confirm the environment variables ([ENVIRONMENT.md](ENVIRONMENT.md)).

### Spam protection that is built in

| Layer | What it does |
| --- | --- |
| Honeypot | A field people cannot see. Bots that fill it are ignored silently |
| Fill time | Submissions sent less than 1.5 seconds after the form appeared are rejected |
| Rate limit | Six submissions per ten minutes from one address |
| Same-origin check | The server only accepts submissions sent from your own pages |
| Validation | Every field is checked again on the server; line breaks are stripped from single-line fields |

Settings are at the top of `src/app/api/contact/route.ts` and in `src/lib/rate-limit.ts`.

### If spam gets through

Add a challenge such as Cloudflare Turnstile (free, your own account): show its widget in `InquiryForm.tsx`, send its token with the form and verify the token in `route.ts` before `deliverInquiry`. This needs a developer for about an hour.

### Keeping records in a database instead

The built-in record is the `.data` folder. To keep submissions in a database or spreadsheet service you own (needed if you host on Vercel and do not want to rely on email alone), replace `saveSubmission` in `src/lib/store.ts`. Personal data is involved, so decide first how long you will keep it.

### Changing the form fields

- Rules and limits: `src/lib/inquiry.ts` (shared by browser and server).
- Layout and labels: `src/components/contact/InquiryForm.tsx`.
- Email layout: `src/lib/mailer.ts`.

### Changing email provider

Only `sendEmail` in `src/lib/mailer.ts` talks to Resend. Replace that one function to use another provider.

---

## Deploying updates

```powershell
git add -A
```

```powershell
git commit -m "Describe what changed"
```

```powershell
git push
```

Vercel publishes each push to `main` automatically. Full details and rollback: [DEPLOYMENT.md](DEPLOYMENT.md).

---

## Backing up and restoring

You have three layers for the website itself, and a fourth for customers' orders. Use all four.

### 1. Git history (every change, on your computer)

See what changed and when:

```powershell
git log --oneline
```

Bring back one file as it was in an earlier commit:

```powershell
git checkout <commit-id> -- path/to/file
```

Undo a whole commit safely:

```powershell
git revert <commit-id>
```

### 2. GitHub (a full copy off your computer)

Every `git push` copies the complete history to your GitHub account. To restore onto a new computer:

```powershell
git clone https://github.com/YOUR-USERNAME/vantix-digital.git
```

```powershell
cd vantix-digital; npm install
```

Then recreate `.env.local` from your password manager (secrets are never in Git).

### 3. An offline archive (before big changes, and a few times a year)

This creates a single file containing every committed file:

```powershell
git archive --format=zip --output="..\vantix-digital-backup.zip" HEAD
```

Store the zip somewhere other than this computer. To restore: unzip it, then run `npm install`.

### 4. Customers' orders and questions (separately, and privately)

The `.data` folder is deliberately left out of Git, GitHub and the archive above, because it contains customers' personal details. Back it up on its own, to a private place:

```powershell
Compress-Archive -Path .data -DestinationPath "..\vantix-orders-backup.zip" -Force
```

Keep that zip somewhere only you can reach. To restore, unzip it into the project folder.

**What is not in any backup unless you do it yourself:** `.data/` (step 4), and `.env.local` (keep your keys in a password manager). `node_modules/` and `.next/` are not backed up either, but both are recreated by `npm install` and `npm run build`.

---

## Keeping the software up to date

Every few months:

```powershell
npm outdated
```

```powershell
npm update
```

```powershell
npm audit
```

Then `npm run lint`, `npm run typecheck`, `npm run build`, look at the site locally and commit. `npm update` stays within safe version ranges. Moving to a new **major** version of Next.js, React or Tailwind is a job for a developer: read that tool's upgrade guide first.

After upgrading, update the version tables in [LICENSES.md](LICENSES.md).

---

## Adding analytics

None is installed. If you decide you want visitor statistics:

- **Privacy-friendly, no cookie banner needed in most places:** Vercel Web Analytics, Plausible or Fathom. Each is a small script added in `src/app/layout.tsx`.
- **Google Analytics:** sets cookies, so in many countries you must ask visitors for consent first.

Choose the provider, create the account yourself, then add its script. If the script loads from another domain, nothing else needs to change: the security headers in `next.config.ts` do not block scripts.

---

## Known notes

- **Console notice "THREE.Clock … deprecated".** Printed once by the 3D library when the hero emblem starts. It comes from inside `@react-three/fiber` and is harmless. It will disappear when that package is updated.
- **3D emblem on low-power devices.** Devices with reduced motion or data saver turned on, or without WebGL, show the flat emblem instead. This is intended.
- **Year in the footer** updates by itself.

## Troubleshooting

| Problem | Try |
| --- | --- |
| `npm` is not recognized | Close and reopen the terminal. If it persists, reinstall Node.js from nodejs.org |
| Port 3000 is in use | `npm run dev -- -p 3001` |
| Strange errors after pulling changes | Delete `node_modules` and `.next`, then `npm install` |
| A change does not appear on the live site | Check Vercel → Deployments for a failed build and read its log |
| Form shows "cannot send messages" on the live site | The email environment variables are missing or wrong. See ENVIRONMENT.md |
