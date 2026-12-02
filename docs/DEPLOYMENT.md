# Deployment

How the website is online today, using accounts that **you** own, and how to move it elsewhere later.

Whenever a step asks you to sign in, create an account, accept terms or pay, do that part yourself. Never share a password or an API key with anyone, including an AI assistant.

---

## Where the site is now (set up on 2 December 2026)

| | |
| --- | --- |
| **Public address** | https://vantix-digital-studio.netlify.app |
| **Host** | Netlify, **Free plan**, in your own account ("Spect Uchiha's team") |
| **Code** | GitHub, private repository `ansijamm/vantix-digital`, branch `main` |
| **Orders and questions** | Netlify Forms: kept in your Netlify dashboard and emailed to you |
| **Cost** | $0. No card was entered anywhere |

You chose a free host. Vercel's free plan was ruled out because its terms limit it to personal or non-commercial use. The address `vantix-digital.netlify.app` and `vantixdigital.netlify.app` were already taken by someone else, so you picked `vantix-digital-studio`.

### How an update reaches the live site

Every `git push` to the `main` branch makes Netlify rebuild and publish the site by itself, in about a minute.

**Each publish costs 15 of your 300 monthly credits.** See the next section before pushing small changes one by one.

To upload a change to GitHub **without** publishing it (for example a change to these documents), put `[skip netlify]` anywhere in the commit message.

### The limits of the free plan

Read from Netlify's own pages on 2 December 2026. They can change: check https://www.netlify.com/pricing/.

| What | Cost in credits |
| --- | --- |
| Monthly allowance | 300 credits |
| Publishing the site | 15 each |
| Visitors' data | 20 per GB |
| Page and file requests | 2 per 10,000 |
| Running the pages | 10 per GB-hour |
| Form submissions | Free |

- **If the credits run out, Netlify pauses the site until the next month.** It emails you at 50%, 75% and 100%. A paused site is offline for everyone.
- As a rough guide: with a handful of updates a month, a few thousand visits fit. This is an estimate, not a measurement.
- See what is left: Netlify → your team → **Usage**. On 2 December 2026, after setup, 255 credits remained.
- **"Powered by Netlify" badge.** On the free plan Netlify adds a small badge to public sites, and removing it is a paid feature. See "The Netlify badge" in [SECURITY.md](SECURITY.md) for how it sits with this site's security policy. It is an open point for you to decide.
- One thing not checked: Netlify's pricing page and website terms show no ban on business use of the free plan. Its full service agreement was not read.

### Settings made in Netlify

| Where in Netlify | Setting | Value |
| --- | --- | --- |
| Manage → General → Project name | Name | `vantix-digital-studio` |
| Manage → Keys and secrets | `NEXT_PUBLIC_SITE_URL` | `https://vantix-digital-studio.netlify.app` |
| Manage → Forms | Form detection | On |
| Manage → Forms → Notifications | Email, any form | `abduladelmailman@gmail.com` (confirmed by you from Netlify's email) |
| Manage → General → Visitor access | Visibility | Public |

No secret keys are stored in Netlify. None are needed for this setup.

To change the address later: change the project name, then change `NEXT_PUBLIC_SITE_URL` to match, then publish once (push any change). To use your own domain (bought from a registrar, yearly fee): Netlify → **Domains**, then set `NEXT_PUBLIC_SITE_URL` to it.

### How the forms work on Netlify

Free hosts do not let a website keep files, so the site cannot save orders itself there. Instead:

1. When the site is built on Netlify it switches itself to "Netlify mode" (see `next.config.ts`).
2. `public/__forms.html` tells Netlify which forms and fields exist: `order` and `question`.
3. "Place an order" and "Ask a question" send what the visitor typed straight to Netlify Forms.
4. Netlify keeps it under **Forms** in your dashboard and emails you. Pressing Reply answers the customer.
5. The visitor sees "received" only when Netlify answered that it took the submission. Otherwise they see "not received" and your email address.

Reading and managing submissions is described in [MAINTENANCE.md](MAINTENANCE.md). A weakness found in Netlify's form handling, and how the site works around it, is in [SECURITY.md](SECURITY.md).

**If you add, remove or rename a form field,** change it in both `src/lib/netlify-forms.ts` and `public/__forms.html`. Netlify silently drops any field that is not listed in that HTML file.

### Checked on the live site on 2 December 2026

- The site opens from outside without any sign-in. 25 pages and files all load. Unknown addresses give "not found".
- A real question sent through `/contact`: accepted by Netlify, thank-you shown with a reference, visible in the dashboard.
- A real order sent through all six steps of `/start` with a picture: accepted, visible in the dashboard with every field and the picture.
- The email alert shows as confirmed in Netlify, and **you confirmed that both test emails arrived in your inbox.** The whole path is proven: form → Netlify → your email.
- Phone width: the home page does not scroll sideways.

---

## Using another host instead

The rest of this document describes the other route: **GitHub** (code) → **Vercel** or another host → **your domain**. Nothing below is needed while the site stays on Netlify. Step 2 (GitHub) is already done.

---

## Before you start

- The project builds cleanly: `npm run build` finishes without errors.
- You have an email address you will keep long-term. Use it for every account below.

---

## Step 1 — Tell Git who you are (once per computer)

```powershell
git config --global user.name "Your Name"
```

```powershell
git config --global user.email "you@example.com"
```

The project already contains a local Git repository with the first commit.

## Step 2 — Put the code on GitHub

> **Done on 2 December 2026.** The code is in the private repository https://github.com/ansijamm/vantix-digital, in the `ansijamm` GitHub account. Git on this computer is signed in to that account, so `git push` now uploads new commits without asking again. Still to do yourself: turn on two-factor authentication for the account if it is not on yet (GitHub → Settings → Password and authentication).
>
> The steps below are kept in case you ever need to repeat this on another computer or with another account.

1. Create your account at https://github.com (free). Turn on two-factor authentication.
2. Click **New repository**.
   - Name: `vantix-digital`
   - Visibility: **Private** (recommended: the code is your business asset)
   - Do **not** add a README, .gitignore or license. The project already has them.
3. GitHub shows a page with commands. In a terminal in the project folder, run the two it lists under "push an existing repository". They look like this, with your username:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/vantix-digital.git
```

```powershell
git push -u origin main
```

4. A browser window opens and asks you to sign in to GitHub. Sign in yourself.
5. Refresh the repository page. Your files are there.

From now on, `git push` uploads every new commit.

## Step 3 — Host it on Vercel

1. Go to https://vercel.com and choose **Continue with GitHub**, so the Vercel account is tied to your GitHub account.
2. Read the plan terms. Vercel's free plan is meant for personal, non-commercial projects, so a business website may need the paid plan. Choose yourself.
3. **Add New → Project**, then **Import** the `vantix-digital` repository. If it is not listed, click **Adjust GitHub App Permissions** and give Vercel access to that one repository.
4. Vercel detects Next.js. Leave the build settings as they are.
5. Open **Environment Variables** and add the values described in Step 4.
6. Click **Deploy**. After about a minute you get an address like `vantix-digital.vercel.app`.

## Step 4 — Environment variables

Add these in Vercel under **Settings → Environment Variables** (details in [ENVIRONMENT.md](ENVIRONMENT.md)):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your public address, for example `https://www.yourdomain.com`. Until you have a domain, use the `.vercel.app` address |
| `RESEND_API_KEY` | From your Resend account. **Required on Vercel** (see below) |
| `CONTACT_TO_EMAIL` | The inbox for orders and questions. **Required on Vercel** |
| `CONTACT_FROM_EMAIL` | Optional. See ENVIRONMENT.md |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PAYMENT_LINK_SECRET` | Only when you switch payments on. See [PAYMENTS.md](PAYMENTS.md) |

After adding or changing a variable: **Deployments → latest → Redeploy**.

### Important: where orders and questions are kept

The website receives every order and question in two ways: it **saves** it in a private folder on the server, and it **emails** it to you.

Vercel, like other "serverless" hosts, does not let a website keep files. So on Vercel the saving step cannot work, and **the email is the only record**. That means:

- On Vercel you must set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Without them the forms show visitors an honest "not received, please email us" message. They never claim success.
- If you would rather not depend on email alone, there are two ways forward, both real choices for you to make:
  1. **Host on a server that keeps files** (a VPS, Render or Railway with a persistent disk). Then both paths work, and `npm run inbox` on that server lists everything. Set `DATA_DIR` to the disk's folder.
  2. **Add a database** to store submissions on Vercel. This is a small development task (one function, `saveSubmission` in `src/lib/store.ts`) and needs a database account of your own.

This was tested on this computer on 2 December 2026: with the folder writable, orders and questions were saved and confirmed; with the folder blocked and no email set up, the form reported "not received".

## Step 5 — Connect your domain

Do this after you have bought a domain from a registrar of your choice.

1. In Vercel: **Settings → Domains → Add**, type your domain (add both `yourdomain.com` and `www.yourdomain.com`).
2. Vercel shows DNS records. Usually:
   - an **A** record for `yourdomain.com`
   - a **CNAME** record for `www`
   Use the exact values Vercel displays.
3. Sign in to your registrar, open the DNS settings for the domain and add those records.
4. Wait. DNS changes take from a few minutes to a day. Vercel shows a tick when the domain is connected and issues the HTTPS certificate automatically.
5. Choose which address is the main one (with or without `www`). Vercel redirects the other.
6. Set `NEXT_PUBLIC_SITE_URL` to the main address and **redeploy**.
7. In Resend, add and verify the same domain so inquiry emails can be sent from it (ENVIRONMENT.md).

## Step 6 — Check the live site

Go through this list on the real address:

- [ ] The home page loads on a phone and on a computer
- [ ] Every menu link scrolls to its section; the mobile menu opens and closes
- [ ] Each portfolio card opens its page
- [ ] **Ask a question:** send a test question. The confirmation shows a reference **and** the email arrives in your inbox
- [ ] **Place an order:** go through the six steps with one picture. The confirmation shows a reference, and the email arrives with the picture attached and the estimate inside
- [ ] Reply to that email. The reply is addressed to the person who filled in the form
- [ ] Open each of the four theme examples, switch between desktop and phone, and open one full screen
- [ ] `https://yourdomain.com/sitemap.xml` and `/robots.txt` show your real domain, not `localhost`
- [ ] Share the address in a messaging app. The preview shows the Vantix Digital image
- [ ] The browser shows the padlock (HTTPS)
- [ ] Optional: run a speed test at https://pagespeed.web.dev

Then tell search engines about the site: add it in Google Search Console and submit `https://yourdomain.com/sitemap.xml`.

## Updating the site later

1. Change the files.
2. Check locally: `npm run dev`, then `npm run build`.
3. Save the change in Git and upload it:

```powershell
git add -A
```

```powershell
git commit -m "Describe what changed"
```

```powershell
git push
```

Vercel builds and publishes every push to `main` automatically, usually within a minute or two. Pushes to any other branch get their own preview address, which is a safe way to look at a change before it goes live.

## Undoing a bad release

- **Fastest:** Vercel → **Deployments** → pick the last good one → **Promote to Production** (or **Instant Rollback**).
- **In the code:** `git revert <commit>` then `git push`.

---

## Moving to another host

The site is a standard Next.js application. It is not tied to Vercel.

### What any host needs

- Node.js 20.9 or newer
- The ability to run a Node server. Pages are rendered per request (the security policy needs that) and the forms and payments use server routes, so plain static file hosting is not enough
- The environment variables from Step 4

### The universal recipe

```powershell
npm ci
```

```powershell
npm run build
```

```powershell
npm run start
```

`npm run start` serves the site on port 3000. Set the `PORT` environment variable to change it. Put it behind HTTPS (most hosts do this for you).

### Options

| Host type | Examples | Notes |
| --- | --- | --- |
| Next.js-aware platforms | Netlify, Render, Railway, AWS Amplify, Cloudflare (via their Next.js adapter) | Connect the GitHub repository, set the environment variables, deploy |
| Your own server or VPS | Any Linux server | Run the universal recipe under a process manager such as systemd or PM2, behind Nginx or Caddy |
| Containers | Any Docker host | Add `output: "standalone"` to `next.config.ts` and use the official Next.js Dockerfile example |

### What changes when you move

| Thing | What to do |
| --- | --- |
| DNS | Point the domain's records at the new host |
| Environment variables | Re-enter them at the new host |
| Saved orders and questions | On a host that keeps files, set `DATA_DIR` to a folder on its persistent disk and copy the old `.data` folder there. On a host that does not keep files, email is the record |
| Rate limiting | The built-in limiter uses memory on each server. Behaviour is the same on any host |
| Email | Nothing. Resend is independent of the host |
| Vercel-only features | None are used. No Vercel Analytics, storage, cron or edge config |

### If you want to drop the server entirely

This is possible but it is real development work, not a setting: the forms would move to a form service, the order process's upload and price check would need another home, the payment routes would be removed, and the per-request security policy in `src/proxy.ts` would be replaced by headers set at the host. Keep the server unless there is a strong reason not to.
