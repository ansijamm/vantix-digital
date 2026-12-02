# Environment variables

Environment variables are settings that live outside the code: the public address of the site, where orders are saved and the secret key for sending email. They are never committed to Git.

## The variables

| Name | Required | Secret | Example | Purpose |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | No | `https://www.yourdomain.com` | The public address of the site, without a trailing slash. Used for canonical links, the sitemap, `robots.txt` and social sharing previews |
| `NEXT_PUBLIC_FORM_BACKEND` | No | No | `netlify` or `server` | Where the two forms send what a visitor typed. Leave it unset: it becomes `netlify` by itself when the site is built on Netlify, and `server` everywhere else. Read when the site is **built** |
| `DATA_DIR` | No | No | `D:\vantix-data` | The folder where orders and questions are saved. Empty means `.data` inside the project folder. Must be a folder the website can write to, outside `public/` |
| `RESEND_API_KEY` | For email notifications. Required on Vercel | **Yes** | `re_...` | API key from your own Resend account |
| `CONTACT_TO_EMAIL` | For email notifications. Required on Vercel | No | `hello@yourdomain.com` | The inbox that receives orders and questions |
| `CONTACT_FROM_EMAIL` | No | No | `Vantix Digital <website@yourdomain.com>` | The sender shown on those emails. Defaults to Resend's test sender |
| `STRIPE_SECRET_KEY` | Only for payments | **Yes** | `sk_test_...` | Your Stripe secret key. Use the test key until you decide to go live. Empty means payments are off |
| `STRIPE_WEBHOOK_SECRET` | Only for payments | **Yes** | `whsec_...` | Lets the site verify that payment messages really come from Stripe |
| `PAYMENT_LINK_SECRET` | Only for payments | **Yes** | a long random value | Signs the payment links you create. Make one with `npm run pay-link -- --new-secret` |
| `PAYMENTS_ALLOW_LIVE` | No | No | `yes` | A live Stripe key is refused unless this is exactly `yes` |

`NEXT_PUBLIC_SITE_URL` is read when the site is **built**. After changing it, redeploy.

## On Netlify (the current host)

Only one variable is set there: `NEXT_PUBLIC_SITE_URL`. The forms go through Netlify Forms, so **no email key, no `DATA_DIR` and no secret of any kind is needed**. The Resend and `DATA_DIR` rows below apply only on other hosts. See "Where the site is now" in [DEPLOYMENT.md](DEPLOYMENT.md).

## What happens when they are missing

| Situation | Behaviour |
| --- | --- |
| Hosted on Netlify | The forms use Netlify Forms and do not look at the email or `DATA_DIR` variables at all |
| `NEXT_PUBLIC_SITE_URL` missing | The site works, but SEO links point to `http://localhost:3000`. Set it before going live |
| Email variables missing, on a computer or server that can keep files | Both forms work. Each order and question is saved in the data folder, and you read them with `npm run inbox`. No email is sent |
| Email variables missing, on a host that cannot keep files (Vercel) | The forms do **not** pretend to succeed. The visitor sees "not received" and your email address, and the server log records the reason. Set the email variables to fix it |
| Email variables set, and the email is sent | The visitor sees "received". The submission is saved too, where the host allows it |
| Email variables set but Resend rejects the message | If the submission was saved, the visitor still sees "received" and the server log records the email problem. If it could not be saved either, the visitor is asked to try again or email you directly |

**The rule behind the table:** every order and question goes down two independent paths, saved on the server and emailed. The customer is told "received" only when at least one of the two really happened.

The same variables serve both forms: "Ask a question" and "Place an order". Payment setup is explained step by step in [PAYMENTS.md](PAYMENTS.md).

## On your computer

A `.env.local` file already exists on this computer. It holds a locally generated `PAYMENT_LINK_SECRET` and a placeholder webhook secret that were used to test the payment code. It contains no account keys. Add your own values to it as you create accounts.

1. Open `.env.local` in the project folder. If it is missing, copy `.env.example` to that name.
2. Fill in the values you need. The names are listed in `.env.example`.
3. Restart `npm run dev`.

`.env.local` is ignored by Git. Never rename it to something that is not ignored, and never paste its contents into a chat, an email or a screenshot.

## On Vercel

1. Open your project on vercel.com.
2. Go to **Settings → Environment Variables**.
3. Add each name and value. Select the **Production** environment (and **Preview** if you want the form to work on preview links).
4. Go to **Deployments**, open the latest one and choose **Redeploy** so the new values take effect.

## Getting the Resend values

1. Create your own account at https://resend.com with an email address you control.
2. **API Keys → Create API key.** Give it "Sending access". Copy it once and store it in your password manager. This is `RESEND_API_KEY`.
3. **Before you own a domain:** leave `CONTACT_FROM_EMAIL` at its default (`Vantix Digital <onboarding@resend.dev>`) and set `CONTACT_TO_EMAIL` to the same address your Resend account uses. Resend's test sender only delivers to the account owner.
4. **After you own a domain:** in Resend, **Domains → Add domain**, add the DNS records it shows at your registrar, wait for "Verified", then set `CONTACT_FROM_EMAIL` to an address on that domain. `CONTACT_TO_EMAIL` can then be any inbox.

## Rotating a key

If a key may have been exposed: delete it in Resend, create a new one, update it in Vercel and in `.env.local`, then redeploy.
