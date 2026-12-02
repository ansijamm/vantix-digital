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
| Business name, public email, menu links, social links | `src/content/site.ts` |
| Hero headline and buttons, About statement, intro lines, contact text | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| Portfolio | `src/content/projects.ts` |
| Process stages | `src/content/process.ts` |
| "Why Vantlix" points | `src/content/values.ts` |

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

Every logo on the site is a file in `public/brand/`. Replace a file with a new one **of the same name** and the site uses it.

| File | Used for |
| --- | --- |
| `vantlix-logo-horizontal.svg` | Header (tablet and desktop), footer |
| `vantlix-logo-compact.svg` | Header on phones |
| `vantlix-logo-stacked.svg` | Social sharing image |
| `vantlix-emblem.svg` | Hero (before the 3D version loads), page transition |
| `vantlix-emblem-mono.svg` | **Shape of the 3D emblem** |
| `vantlix-wordmark.svg` | The oversized VANTLIX type in the hero and footer |
| `vantlix-favicon.svg`, `favicon-48.png` | Browser tab icon |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Phone home-screen icons |
| `vantlix-avatar.svg`, `vantlix-avatar-1024.png` | Social profile picture |

Things to know when replacing them:

- **3D emblem.** It is built from `vantlix-emblem-mono.svg`. A replacement must be drawn with filled shapes (paths), not strokes, text or embedded images.
- **Oversized type.** `vantlix-wordmark.svg` is used as a stencil, so only its shape matters, not its colors. If the new wordmark has different proportions, update `--wordmark-ratio` near the top of `src/app/globals.css` to its width divided by its height.
- **PNG icons.** After changing `vantlix-avatar.svg` or `vantlix-favicon.svg`, run `npm run brand:png` to regenerate the PNG files.

### Adjusting the current logo

The current logo is drawn by `scripts/generate-brand.mjs`. The numbers near the top of the `emblem` function control its proportions (blade thickness, stroke thickness, width of the cut, angle). After editing, run:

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

## Managing inquiry submissions

### Where inquiries go

Each valid submission is emailed to the address in `CONTACT_TO_EMAIL`. Press **Reply** in your mail program to answer the person directly: their address is set as the reply-to.

The website does not store inquiries. Your inbox is the record. If you want a second copy, add a forwarding rule in your mail program, or see "Keeping a log" below.

### Checking that it works

Send yourself a test from the live site after every deployment that touches the form. If an email does not arrive:

1. Check the spam folder.
2. Vercel → your project → **Logs**. Lines starting with `[contact]` explain what happened.
3. Resend → **Emails** shows every message and its delivery status.
4. Confirm the environment variables ([ENVIRONMENT.md](ENVIRONMENT.md)).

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

### Keeping a log

To keep a permanent record outside your inbox, extend `deliverInquiry` in `src/lib/mailer.ts` to also write to a database or spreadsheet service you own. Personal data is involved, so decide first how long you will keep it.

### Changing the form fields

- Rules and limits: `src/lib/inquiry.ts` (shared by browser and server).
- Layout and labels: `src/components/contact/InquiryForm.tsx`.
- Email layout: `src/lib/mailer.ts`.

### Changing email provider

Only `sendWithResend` in `src/lib/mailer.ts` talks to Resend. Replace that one function to use another provider.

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

You have three layers. Use all three.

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
git clone https://github.com/YOUR-USERNAME/vantlix-digital.git
```

```powershell
cd vantlix-digital; npm install
```

Then recreate `.env.local` from your password manager (secrets are never in Git).

### 3. An offline archive (before big changes, and a few times a year)

This creates a single file containing every committed file:

```powershell
git archive --format=zip --output="..\vantlix-digital-backup.zip" HEAD
```

Store the zip somewhere other than this computer. To restore: unzip it, then run `npm install`.

**What is not in any backup:** `node_modules/` and `.next/` (both are recreated by `npm install` and `npm run build`), and `.env.local` (keep your keys in a password manager).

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
