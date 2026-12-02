# Payments

What was researched, what is recommended, what is built, and how to switch it on in **test mode**.

**Status: built and switched OFF.** No payment account exists yet, no keys are set and no payment can be taken. Live payments additionally require a deliberate switch (section 6). Payment terms are recommendations awaiting the owners' approval.

---

## 1. Providers compared (research, 1 December 2026)

United States, online card payments. Fees are from each provider's own pricing page unless marked.

| | Stripe | Square | PayPal | Wave |
| --- | --- | --- | --- | --- |
| Card fee online | 2.9% + 30¢ | 3.3% + 30¢ on the free plan | 3.49% + 49¢ (PayPal Checkout), 2.99% + 49¢ (cards)* | 2.9% + 60¢ |
| Bank payment (ACH) | 0.8%, capped at $5 | 1%, $1 minimum | 1%, capped at $10* | not shown |
| Apple Pay / Google Pay | Yes, no extra fee listed | Yes on payment links* | not verified | not verified |
| Hosted checkout (you never touch card data) | Yes | Yes (payment links, invoices) | Yes* | Yes (invoices) |
| Invoices | 0.4% per paid invoice | included in the fee above | included | included |
| Payout time | 2 business days (first payout 7 to 14 days) | next business day | not verified | not verified |
| Dispute fee | $15 | none listed | $15 to $20* | not verified |
| Account age | 13+, under 18 needs a legal guardian as account owner | 18+* | not verified | not verified |

\* Second-hand or from search results only. PayPal's own fee page could not be read during research. Confirm on the provider's site before relying on it.

Sources: stripe.com/pricing, stripe.com/invoicing/pricing, docs.stripe.com/payouts, docs.stripe.com/apple-pay, support.stripe.com (age requirement); squareup.com/us/en/payments/our-fees and Square help articles; platformdtc.com/fees/paypal/united-states (a transcription of PayPal's fees); waveapps.com/pricing.

Worked example, a $1,500 card deposit: Stripe $43.80, Square $49.80, PayPal Checkout $52.84. By bank payment through Stripe: $5.

## 2. Recommendation

**Stripe**, using its hosted Checkout page.

- Lowest card fee of the four, and bank payments capped at $5, which matters on larger balances.
- Cards, Apple Pay and Google Pay on one checkout page without extra work.
- Card details are typed on stripe.com. The website never sees, handles or stores them, which keeps Vantlix Digital out of the heaviest card-security obligations.
- Works with the test mode this project needs.

PayPal is worth adding later only if customers ask for it. It costs more per payment and, for US accounts, cannot be offered through Stripe.

**Requirements you must meet yourselves:** a Stripe account in your own name or business name, identity and tax details as Stripe asks, and a US bank account. If the account owner is under 18, Stripe requires a legal guardian to own the account. Check Stripe's current requirements when you sign up.

## 3. Recommended payment terms (not final)

| Project total | Schedule |
| --- | --- |
| Under $5,000 | 50% deposit before work starts, 50% before launch |
| $5,000 and above | 40% deposit, 30% when the design is approved, 30% before launch |

Also recommended, and to be written into your quote or contract before they apply: the deposit is non-refundable once work has started; the final payment is due before the site goes live or files are handed over; two or three rounds of changes are included (as listed per theme); extra work is quoted separately.

These follow common practice found in research (deposits of 25% to 50%, balance before launch). They are not legal advice. Have your terms checked before you rely on them.

The figures are in `src/content/pricing.ts` under `paymentTerms`. The FAQ and the estimate read them from there.

## 4. How the built integration works

There is no shopping cart and no "pay now" button on the public site, because a project price is only final after a written quote.

1. A customer sends a request from the builder. You agree a quote with them.
2. You create a payment link for the agreed amount:

```powershell
npm run pay-link -- --ref VD-261201-ABC123 --amount 600 --label "Deposit"
```

3. The link looks like `https://yourdomain.com/pay/…`. The reference, amount and expiry are inside it, signed with your `PAYMENT_LINK_SECRET`. If anyone changes the amount, the link stops working.
4. The customer opens the link, sees the amount and presses **Continue to secure checkout**. The website asks Stripe for a checkout page and sends the customer to stripe.com.
5. After payment Stripe sends a signed message to `/api/stripe/webhook`. The website checks the signature and emails you "Payment received". The customer's browser is never trusted to say a payment succeeded.
6. Your Stripe dashboard is the record of truth. Check it before starting work.

A simpler alternative that needs no code at all: create a Payment Link or an Invoice inside the Stripe dashboard and email it. Both approaches can be used side by side.

## 5. Switching on TEST mode

Do the account steps yourself. Never paste a key into a chat.

1. Create your Stripe account at https://stripe.com. Stay in **Test mode** (the toggle in the dashboard).
2. **Developers → API keys.** Copy the **secret key** that starts with `sk_test_`.
3. Create the link-signing secret:

```powershell
npm run pay-link -- --new-secret
```

4. Put these in `.env.local` (and later in Vercel → Settings → Environment Variables):

```
STRIPE_SECRET_KEY=sk_test_...
PAYMENT_LINK_SECRET=...
STRIPE_WEBHOOK_SECRET=whsec_...
```

5. For the webhook secret, in Stripe: **Developers → Webhooks → Add endpoint**, address `https://yourdomain.com/api/stripe/webhook`, event `checkout.session.completed`. Copy its signing secret (`whsec_…`). For testing on your own computer, Stripe's CLI can forward events to `localhost:3000/api/stripe/webhook`.
6. Restart the site, create a payment link and pay it with Stripe's test card `4242 4242 4242 4242`, any future expiry date and any three digits.
7. Confirm: the Stripe test dashboard shows the payment, and the "TEST payment" email arrives.

A file named `.env.local` already exists on this computer with a locally generated `PAYMENT_LINK_SECRET` and a placeholder webhook secret, used for the tests below. Replace the placeholder with your real test value in step 5.

## 6. Going live (only when both owners decide to)

A live key (`sk_live_…`) is **refused** by the website unless this is also set:

```
PAYMENTS_ALLOW_LIVE=yes
```

Before setting it: payment terms approved and written into your quote template, a refund policy decided, a real test-mode payment completed end to end, the live webhook endpoint added in Stripe, and both owners in agreement.

## 7. What has and has not been tested

Tested on 1 December 2026, without a Stripe account:

| Check | Result |
| --- | --- |
| A genuine payment link shows the right amount and reference | Pass |
| A link with a changed amount, a broken signature, extra parts, or an expired date is refused | Pass |
| Zero, absurd or malformed values inside a link are refused | Pass |
| The checkout route refuses requests from other websites | Pass |
| With no Stripe key, the pay page says payment is not switched on and offers no button | Pass |
| A live key without the explicit switch is blocked | Pass |
| Webhook: correct signature accepted | Pass |
| Webhook: wrong secret, missing signature, altered message, message older than five minutes refused | Pass |
| Webhook: the same event delivered twice is acted on once | Pass |

Run the automated part again at any time with `npm run test:payments`.

**Not tested, because it needs your Stripe account:** creating a real checkout page, paying with a test card, Apple Pay and Google Pay on the checkout, and receiving a real webhook from Stripe. Do section 5 before trusting the flow.

## 8. Limits to know about

- Duplicate webhook events are remembered in the server's memory for 24 hours. On serverless hosting a repeat could reach a different server instance and send a second notification email. No money is involved, only the email. Stripe's dashboard stays correct.
- Refunds, disputes and receipts are handled in the Stripe dashboard, not on the website.
- Amounts are in US dollars only.
