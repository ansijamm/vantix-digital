# Security report

An honest account of how the Vantix Digital website is protected, what was tested, what is not covered and what to keep doing.

Date of this report: 1 December 2026. Tests were run on this computer against the production build (`npm run build`, `npm run start`).

**No website is immune to attack.** This one is built to current good practice (Next.js security guidance and the OWASP Top 10 as a checklist) and its attack surface is deliberately small. It has not had an independent professional security test.

---

## 1. What makes the attack surface small

| Design choice | What it removes |
| --- | --- |
| No database | SQL and NoSQL injection, database theft, leaked connection strings |
| No accounts, no logins, no admin area | Password attacks, session theft, broken access control |
| No cookies set by the site | Cookie theft, most cross-site request forgery. The only thing kept in the browser is a note, for the length of the visit, that the opening animation has already played |
| Customer submissions are saved in a private folder outside the public website, and emailed | No web address leads to them. They are files, not a database, so there is nothing to inject into. See "Stored orders and questions" below for what this does **not** protect against |
| Uploaded pictures are never saved where the site could serve them | Uploaded files being opened or run from the website |
| Payments happen on Stripe's pages | Card data never reaches this website |
| Three server routes that accept input, one that accepts Stripe's signed messages | Few places to attack, each written defensively |

## 2. Protections in place

### Input and injection

- Every form is validated in the browser for convenience and **again on the server**, which is the check that counts (`src/lib/inquiry.ts`, `src/lib/project-request.ts`).
- Length limits on every field. Control characters stripped. Line breaks removed from single-line fields, which blocks email header injection.
- Choices in the order process (theme, features, delivery) are accepted only if they exist in the price list. The price is recalculated on the server; a total sent by the browser is ignored.
- Links typed by customers must be ordinary `http` or `https` web addresses.
- Everything placed into an email is escaped, so a message cannot inject HTML into your inbox.
- The site never builds HTML from visitor input. React escapes all text it displays.

### Cross-site scripting (XSS) and content injection

A **Content Security Policy** is sent with every page (`src/proxy.ts`):

- Scripts run only if they carry a random value generated for that single request.
- Inline event handlers, `javascript:` links and code built from text (`eval`) are blocked.
- Images, fonts, styles and connections are limited to this website's own address.
- The site cannot be placed inside a frame on another website (clickjacking).

One relaxation: inline `style` attributes are allowed, because the animation libraries position elements that way. This does not allow script execution.

### Cross-site request forgery (CSRF)

Server routes accept form submissions only from this website's own pages (`Origin` and `Sec-Fetch-Site` are checked in `src/lib/request-guard.ts`). There are no cookies or logged-in sessions for a forged request to abuse.

### Abuse and spam

| Layer | Ask a question | Place an order | Checkout |
| --- | --- | --- | --- |
| Rate limit per address, per 10 minutes | 6 | 4 | 10 |
| Hidden honeypot field | Yes | Yes | n/a |
| Minimum time to fill | 1.5 s | 4 s | n/a |
| Size limit on the request | 16,000 characters | 4.2 MB | 4,000 characters |

### File uploads (reference pictures)

- At most 4 pictures.
- The visitor's browser shrinks each picture and re-saves it as a JPEG before sending. Other formats never leave the device.
- The server accepts **JPEG only**, at most 900 KB each, and checks the first and last bytes of every file to confirm it really is a JPEG, whatever its name or label claims.
- The file name supplied by the visitor is ignored. The server names files `reference-1.jpg` and so on.
- Pictures are saved beside their order in the private data folder and attached to the email to you. They are never placed in a public folder and can never be requested from the website.
- SVG, PDF, Office documents, archives and anything executable are refused.

### Stored orders and questions

Since 2 December 2026 every order and question is saved on the server (`src/lib/store.ts`), so that nothing is lost if an email goes missing.

- **Where:** the folder named by `DATA_DIR`, or `.data` in the project folder. One folder per submission, named with a reference the server generates. A name sent by a visitor is never used in a file path.
- **Not reachable from the web:** the folder is outside `public/`. No page or route reads it. The only reader is `npm run inbox`, which you run yourself on the server.
- **Not in Git:** `.data` is ignored, so customer data cannot be pushed to GitHub by accident.
- **Honest results:** a visitor is told "received" only if the submission was really saved, really emailed, or both. Tested both ways (section 3).
- **What this does not do:** the files are plain text, not encrypted. Anyone who can sign in to the server or the hosting account can read them. There is no automatic deletion. See "Unresolved risks".

This folder method is used on your own computer and on hosts that keep files. **It is not used on Netlify,** where the site is hosted today. The next section describes what applies there.

### On Netlify, the current host (since 2 December 2026)

On Netlify the two forms are sent by the visitor's browser straight to **Netlify Forms**. Netlify stores each submission in your dashboard and emails you. This changes several things in this report, and you should know them plainly.

**What is weaker than on a host with its own server routes**

- **The checks run in the visitor's browser, not on a server you control.** The form still checks every field before sending, but a person who wants to can skip the form and post anything they like directly to Netlify Forms. The protections in the tables above (server-side validation, rate limits, the price recalculated on the server, JPEG-only uploads checked by content) apply to the site's own server routes and are **not in force for Netlify Forms**.
- **So treat what arrives as untrusted.** An order's estimate is a guide worked out in the customer's browser. A "reference picture" link could in principle point to a file that is not a picture. Open pictures only when you expect them. Never run a file. Links typed by a customer should be looked at before opening.
- **Spam filtering is Netlify's,** not this site's: an automatic filter plus a hidden trap field. It can wrongly mark a real message as spam. Such a message is kept but not emailed, so look at the Spam list in Forms from time to time.
- **Customer data is held by Netlify** (and passes through its email sender). Its security is then Netlify's and your Netlify account's. Turn on two-factor sign-in for that account.

**What stays true**

- A visitor is told "received" only when Netlify answered that it took the submission. Tested on the live site (section 3).
- No keys or secrets exist for this setup, so none can leak.
- The Content Security Policy, the security headers and HTTPS all apply as before. Checked on the live address.

**A weakness found in Netlify's form handling, and the workaround**

Found by testing on the live site on 2 December 2026:

- If anyone sends Netlify a form post it does not recognize (for example with a form name that does not exist), Netlify answers "not found" **and then remembers that answer for the address** for a long time. Every later post to the same address, real ones included, then gets "not found" without being looked at, until the site is next published. One stray or hostile request could silence both forms.
- During testing, my own probe request caused exactly this, and the next real test submission was refused. The form told the visitor honestly that nothing was received.
- **Workaround in the site** (`src/lib/netlify-forms.ts`): Netlify remembers the answer per exact spelling of the address. The same file can be addressed in about a hundred million equivalent spellings, so each send uses a new random one, and a refused send is tried again at another. A spelling nobody has used before always reached the real form handler in testing.
- **What remains:** this relies on behaviour Netlify does not document and could change. Someone determined could still interfere, at a cost of very many requests. If the forms ever report "not received" to real customers, publishing the site again clears Netlify's memory. Your email address is always shown as the fallback.

**The Netlify badge**

On the free plan Netlify adds a small "Powered by Netlify" badge to public sites by inserting its own script into every page. Removing the badge is a paid feature.

- The site's strictest script rule would have blocked that script entirely. On Netlify the rule was therefore relaxed one step (`src/proxy.ts`): script files from the site's own address may run, as well as scripts carrying the per-request code. Scripts from any other website stay blocked.
- Result, checked on the live site: Netlify's script now loads and creates the badge's frame, but a second small script inside that frame is still blocked by the policy, and **the badge does not visibly appear**.
- Making it appear would mean listing that inner script's fingerprint in the policy (which breaks whenever Netlify changes the badge) or lowering the protection against injected scripts further. Neither was done.
- **This is an open point for you.** If Netlify requires the badge on free sites and you want to be certain you comply, the choices are: accept a weaker script policy, or move to a paid Netlify plan that removes the badge. Netlify's terms on this were not read.

**Malware scanning:** there is no antivirus scan, because that needs a paid external service. The practical protection is the combination above: only genuine JPEG images are accepted, they are never served or run by the site, and they reach you through your email provider, which scans attachments itself. See "Unresolved risks".

### Payments

- Hosted checkout on stripe.com. No card data on this site.
- Payment links are signed. The amount cannot be altered.
- Stripe's messages are accepted only with a valid signature and only if less than five minutes old.
- Repeat deliveries of the same event are acted on once. Checkout creation uses an idempotency key, so a double click cannot create two checkouts.
- Live keys are refused unless `PAYMENTS_ALLOW_LIVE=yes` is set on purpose.

### Secrets

- All keys are read from environment variables on the server. None is sent to the browser. Only `NEXT_PUBLIC_SITE_URL` is public, and it is not a secret.
- `.env.local` is ignored by Git. `.env.example` contains names only.
- Error messages shown to visitors are generic. Details go to the server log, without customer text.

### Transport and headers

Sent on every response (`next.config.ts`): `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` (camera, microphone, location and payment APIs off), `Cross-Origin-Opener-Policy`. HTTPS itself is provided by the host (Vercel issues and renews certificates automatically).

### Dependencies

- Eight runtime packages, all mainstream. No package was added for phase two: uploads, payments and the security policy use what Node.js and Next.js already provide.
- `npm audit` reported **0 known vulnerabilities** on 1 December 2026.

### Logging

Refused requests are logged with a time and a reason (`[security] …`), without names, emails or message text.

---

## 3. Tests performed

All passed. Run on 1 December 2026 unless a later date is shown.

**Content Security Policy (browser, production build)**

| Attempt | Result |
| --- | --- |
| Inline event handler injected into the page | Blocked |
| `javascript:` link | Blocked |
| Running code from a text string | Blocked |
| Script inside an injected frame | Blocked |
| Loading an image from another website | Blocked |
| Sending data to another website | Blocked |
| The site's own pages: home, themes, each theme example, builder, brand, portfolio | No policy violations |

**Contact form route**

| Attempt | Result |
| --- | --- |
| Wrong content type | 415 refused |
| Request from another website | 403 refused |
| Honeypot filled | Silently ignored, nothing delivered |
| Submitted too fast | 400 refused |
| Invalid name, email, service, message | 422 with field errors |
| Malformed JSON | 400 refused |
| Line breaks in the name (header injection) | Flattened to one line |
| More than six attempts in ten minutes | 429 refused |
| Email not configured, production | 503, visitor shown the email address, nothing stored |

*That last row describes the site as it was on 1 December, before submissions were saved on the server. The current behaviour is in "Saving and honest confirmations" below.*

**Saving and honest confirmations (production build, 2 December 2026)**

| Attempt | Result |
| --- | --- |
| Question sent from `/contact` in the browser, email not configured | Saved to `.data/inquiries/<reference>/submission.json`. Visitor shown "We have your question" and the reference. `npm run inbox` listed it |
| Order placed through all six steps of `/start` with one picture (a PNG, converted to JPEG on the device), email not configured | Saved to `.data/orders/<reference>/` with `submission.json` and `reference-1.jpg` (confirmed to be a valid 900×600 JPEG). Server recalculated the estimate: $2,400 + $250 + $350 = $3,000. Visitor shown "We have your order" and the reference |
| Empty question form, empty order steps | Field errors shown, nothing sent |
| Data folder deliberately blocked, email not configured | 503. Visitor shown "Your question was not received… please email us directly", the form and their text kept on screen. **No success message** |
| Request from another website | 403 refused |
| Honeypot filled | Answered "ok" and silently ignored. Nothing saved |
| Submitted too fast | 400 refused |
| Script tag as a name, invalid email, short message | 422 with field errors, nothing saved |

Not tested, because no account exists yet: real email delivery through Resend, and the case where the email is sent but saving fails (the normal situation on Vercel). The code path is the same one tested above with the roles reversed.

The test submissions were deleted afterwards.

**Live site on Netlify (2 December 2026, https://vantix-digital-studio.netlify.app)**

| Attempt | Result |
| --- | --- |
| Open the site from outside, with no Netlify sign-in | 200. Content Security Policy header present, `X-Frame-Options: DENY` |
| 25 pages and files reached from the site's own links | All load |
| Unknown address | 404 |
| Question sent through `/contact` in the browser | Netlify answered 200. Thank-you shown with reference `VD-261202-0A02A5`. Listed in Netlify Forms |
| Order sent through all six steps of `/start?theme=luxury-signature` with one picture | Theme was preselected from the link. Netlify answered 200. Thank-you shown with reference `VD-261202-67D897`. Listed in Netlify Forms with all 25 fields and the picture. Estimate $5,500 + $450 = $5,950 |
| Post with a form name Netlify does not know | 404. The site treats this as "not received" |
| The same test before the workaround: real submission right after an unknown post | Refused with a remembered 404. Visitor shown "Your question was not received… email us directly". **No success message** |
| Real submission to a freshly spelled address after the plain address was refused | Accepted (200) |
| Three near-identical test posts sent within one second | Netlify filed them under Spam: stored, not emailed |
| Email alert | Recipient `abduladelmailman@gmail.com` shown as confirmed in Netlify. **The owner confirmed on 2 December 2026 that both test emails (the question and the order) arrived in the inbox** |
| Home page at phone width | No sideways scrolling |

The test submissions are labelled "TEST" and were left in Netlify Forms for the owner to see and delete.

**Order process route (1 December 2026)**

| Attempt | Result |
| --- | --- |
| Valid request with two pictures, hostile file names (`../../evil.jpg`, `photo.php.jpg`) | Accepted, saved as `reference-1.jpg`, `reference-2.jpg` |
| Browser sends its own total of $1 | Ignored. Server calculated $3,450, the correct figure at the prices in force during the test |
| PNG file labelled as JPEG | Refused |
| HTML file | Refused |
| HTML file labelled as JPEG | Refused |
| SVG with a script | Refused |
| Five pictures | Refused |
| Picture over the size limit | Refused |
| Theme or feature that does not exist | Refused |
| `javascript:` in a link field | Refused |
| Too fast, honeypot, too short | Refused or silently ignored |
| Request from another website | 403 refused |
| Five rapid requests from one address | Fifth refused (429) |

**Payments:** see the table in [PAYMENTS.md](PAYMENTS.md), section 7. Twenty-one automated checks, run with `npm run test:payments`.

**Other**

| Check | Result |
| --- | --- |
| `npm audit` | 0 vulnerabilities |
| Files staged for Git checked for `.env`, `.data`, keys | None present |
| Unknown addresses | 404 |
| Founder "needs input" notes | Not present in the production pages |

---

## 4. Unresolved risks and honest limits

| Risk | Why it remains | What to do |
| --- | --- | --- |
| No antivirus scan of uploaded pictures | Needs a paid scanning service | Open attachments only in your mail program's preview. If orders become frequent, add a scanning service or move uploads to scanned storage |
| Rate limits are kept in memory | Avoids a database. On serverless hosting each server instance counts separately, so a determined attacker gets more attempts than the limit suggests | Good enough for launch. If spam appears, add Cloudflare Turnstile (free) or a hosted rate limiter |
| Rate limiting trusts the `X-Forwarded-For` header | Correct on Vercel, which overwrites it. On another host a visitor could fake it | If you leave Vercel, make sure the new host or proxy sets that header itself |
| Inline styles are allowed by the policy | Required by the animation libraries | Low risk. Revisit if those libraries change |
| No independent penetration test | Not in scope | Worth doing before handling larger payments |
| Denial-of-service attacks | Handled by the host, not by this code | Vercel provides basic protection. Add Cloudflare in front if it becomes a problem |
| Stripe flow tested without a Stripe account | No account exists yet | Complete the test-mode steps in PAYMENTS.md before going live |
| Reduced-motion and screen-reader behaviour | Built in, checked by code inspection, not with assistive technology | Test with a screen reader before launch |
| The security of your accounts | Outside the code | Two-factor authentication on GitHub, Vercel, Stripe, Resend, your registrar and your email. This matters more than anything in this document |
| Email inbox as a store of customer data | By design | Protect that inbox. Decide how long you keep orders and questions |
| Saved orders and questions are not encrypted | They are plain files in the private data folder, protected by who can access the server, not by the website | Use full-disk encryption on any computer or server that holds them. Limit who can sign in. Never copy the folder into a shared or public place |
| No automatic deletion of saved submissions | Not built | Decide a retention period and delete old folders by hand. Delete a customer's folder when they ask (the privacy page promises this) |
| Saved submissions are not backed up by GitHub | On purpose: customer data must not go into a code repository | Back up the data folder separately, somewhere private |
| On Vercel nothing can be saved | Vercel does not let a website keep files | Email (Resend) is required there and is the only record. See DEPLOYMENT.md for the alternatives |
| On Netlify, form checks are not enforced by a server | Netlify Forms accepts posts directly | Treat every submission as untrusted (see "On Netlify, the current host"). If abuse appears, add Netlify's reCAPTCHA option to the forms, or move the forms back behind the site's own server routes with an email service |
| Netlify can remember a "not found" answer and refuse real submissions | Behaviour of Netlify's network, not of this site | Worked around with a new address per send. If customers report "not received", publish the site again and tell Netlify support |
| Netlify may wrongly file a real message as spam | Automatic filter | Look at Forms → Spam every week or two |
| Submissions on Netlify exist only in Netlify | No second copy is made | Use "Download CSV" in Forms regularly, and keep the notification emails |
| The Netlify badge does not show | Part of it is blocked by the site's security policy | Open point for the owner. See "The Netlify badge" |
| The free plan pauses the site when its monthly credits run out | Netlify's rule | Watch the usage emails. Do not publish many small changes one by one |
| The four theme examples use stock photographs | Free Unsplash License, checked by eye for faces, logos and artworks, not by a lawyer | Sources are recorded in LICENSES.md. Replace any picture you have doubts about |

## 5. Maintenance

**Every month**

```powershell
npm audit
```

```powershell
npm outdated
```

Apply updates with `npm update`, then run `npm run lint`, `npm run typecheck`, `npm run test:payments` and `npm run build` before deploying.

**When a security update for Next.js or React is announced:** update that package the same week.

**Every few months:** review who has access to GitHub, Vercel, Stripe and Resend. Remove anyone who no longer needs it. Rotate the Resend key and `PAYMENT_LINK_SECRET` once a year, or immediately if one may have been exposed.

**If something looks wrong** (unexpected emails, unknown deployments, payments you did not expect):

1. Change the passwords of the affected accounts and check two-factor settings.
2. Rotate every key: create new ones, update them in Vercel, delete the old ones.
3. In Vercel, roll back to the last deployment you trust.
4. Check `git log` for commits you do not recognise.
5. In Stripe, review recent payments and payouts and contact Stripe support if anything is unfamiliar.
6. Write down what happened and when, while it is fresh.

**Backups and recovery:** the website holds no customer data, so recovery means restoring code. Git history plus the GitHub copy plus an occasional offline archive cover it. The steps are in [MAINTENANCE.md](MAINTENANCE.md), "Backing up and restoring".
