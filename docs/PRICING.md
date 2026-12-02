# Pricing

How the Vantlix Digital prices were set, what the market charges, and where to change a price.

**Status (1 December 2026): the four theme starting prices were chosen by the owner.** They are lower than first recommended (previously $1,200, $2,900, $6,500 and $950). Add-on prices and payment terms were kept as recommended. Nothing has been published.

Internal cost and margin working is deliberately **not** in this file. It is kept in the private vault note "Vantlix Digital - Pricing (internal)".

---

## 1. Where prices live

One file controls every price on the website: [`src/content/pricing.ts`](../src/content/pricing.ts).

Theme cards, the comparison table, the FAQ, the project builder, the estimate emailed to you and the payment schedule all read from it. The calculation itself is in [`src/lib/estimate.ts`](../src/lib/estimate.ts) and runs twice: in the visitor's browser for the live estimate, and again on the server when a request is sent, so a customer can never submit a total the price list does not support.

To change a price: edit the number in `pricing.ts`, run `npm run build`, deploy.

---

## 2. What the market charges (research, 1 December 2026)

Figures are in US dollars. They come from the sources listed in section 6. Most are vendor and marketplace articles without a disclosed method, so treat them as ranges, not facts about any one competitor.

| Segment | Typical range | What that usually includes | Sources |
| --- | --- | --- | --- |
| Budget and template packages | $399 to $3,000 | 3 to 5 pages on a template, light edits, 1 to 2 rounds of changes, about a week | S2, S10, S11, S15 |
| Freelance designer, about 5 pages | $2,000 to $5,000 (simple brochure sites $1,000 to $3,000) | Responsive design, basic SEO, 1 major round of changes, client supplies text, 3 to 4 weeks | S1, S2, S4 |
| Small studio (2 to 10 people) | $5,000 to $15,000, with packages from $2,500 | Discovery, CMS, SEO setup, training. One published ladder: $2,500 (5 pages), $4,500 (8 pages), $7,500 (10 to 12 pages) | S1, S9, S10 |
| Standard custom site, 5 to 10 pages | $3,000 to $10,000 | Custom design, CMS, 2 to 3 rounds, 4 to 8 weeks | S4, S5, S6, S10 |
| Established agency | $15,000 to $50,000 and up | Strategy, research, full custom build | S1, S7 |
| Premium (heavy animation, 3D) | $20,000 to $100,000 at agencies; solo specialists quote from about $8,000 | One or more 3D or WebGL features, 8 to 20 weeks. Sources differ by about five times | S12, S13 |
| Landing page | $500 to $5,000 | Freelancers $500 to $1,500 for a basic page, up to $3,000 with integrations | S4, S10, S14 |
| Small online store | $2,000 to $10,000 (freelancer) | Theme customization, product setup, 2 to 4 weeks | S15, S16 |

Add-ons and recurring work:

| Item | Market range | Sources |
| --- | --- | --- |
| Booking or CRM integration | $500 to $1,500 | S10 |
| Ecommerce catalog setup | $500 to $3,000; ecommerce adds $2,000 to $10,000 to a project | S2, S16 |
| Copywriting | $75 to $150 per page | S10 |
| Logo by a freelancer | $300 to $1,500 | S17 |
| SEO setup | $300 to $1,500 one-time | search snippets only |
| Rush delivery | 15% to 50% surcharge | S2, S3, S12 |
| Monthly care plan | Most between $100 and $150; published ladders from $89 to $499 | S10, S19, S20 |
| Hourly rates | Freelancers mostly $40 to $75; US agencies $100 to $149 | S1, S7 |

Payment terms seen in the market: deposits of 25% to 50%, with 50% common under $5,000; staged payments on larger projects; final balance due before launch; 2 to 3 rounds of changes included (S3, S10, S11, S23).

---

## 3. Vantlix Digital prices

These are **our own prices**, not market data. Each sits inside the market range for comparable work.

| Theme | From | Pages included | Extra page | Rounds of changes | Typical delivery | Where it sits |
| --- | --- | --- | --- | --- | --- | --- |
| Essential Studio | $900 | 4 | $150 | 2 | 2 to 3 weeks | Top of the one-week template range ($399 to $900), just below freelance brochure sites ($1,000 to $3,000) |
| Modern Professional | $2,400 | 6 | $250 | 2 | 4 to 6 weeks | Just under a small studio's entry package ($2,500), with one more page |
| Luxury Signature | $5,500 | 8 | $450 | 3 | 8 to 12 weeks | Middle of the standard custom range ($3,000 to $10,000), well below agency premium pricing |
| Christmas Limited Edition | $750 | 1 | $200 | 1 | 1 to 2 weeks | Lower half of the freelance landing page range ($500 to $1,500) |

Other figures in the price list:

| Item | Price | Market reference |
| --- | --- | --- |
| Tailored design | +20% of the theme price | our own structure |
| Bespoke design (Modern Professional, Luxury Signature) | +45% of the theme price | our own structure |
| Single-page website on a multi-page theme | 35% off the theme price | keeps a landing page inside the $500 to $3,000 market range |
| Custom animations and interactions | $600 (included in Luxury Signature) | below specialist rates for animation |
| 3D element or special effect | $1,500 | specialists add $2,000 to $4,000 for a hero effect (S13) |
| Booking system | $550 | market $500 to $1,500 |
| Online store, up to 25 products | $1,800 | market $500 to $3,000 for setup |
| Advanced forms | $250 (included in Luxury Signature) | our own estimate |
| Content management | $500 (included in Modern Professional and Luxury Signature) | commonly included from mid tiers |
| Extra integration | $200 each | our own estimate |
| Copywriting, up to five pages | $450 | market $75 to $150 per page |
| Logo and brand kit | $750 | market $300 to $1,500 |
| Search setup | $350 | market $300 to $1,500 |
| Care plan | $99 per month | market mostly $100 to $150 |
| Priority delivery | +25% | market 15% to 50% |
| Flexible delivery | 5% off | our own incentive |

Payment structure used in the estimate (also awaiting approval): 50% deposit and 50% before launch under $5,000; 40% / 30% / 30% from $5,000 upward.

**Why not cheaper.** Entry offers of $399 to $900 exist, but most are template installs with almost no tailoring. Essential Studio now sits at the top of that band and includes tailoring to the brand, two rounds of changes and a launch. Going lower would leave little paid time per project.

**Why not higher.** Vantlix Digital is new and its portfolio is demonstration work. Until there are real client projects and testimonials, prices near the bottom of each comparable range are easier to win. The owner chose the lower set for that reason. Review them after the first few projects: these prices leave less per hour than the first recommendation, so they are a launch position, not a permanent one.

---

## 4. Rules the builder enforces

| Rule | Reason |
| --- | --- |
| An online store needs Modern Professional or Luxury Signature | Essential Studio and the Christmas edition are not built for a product catalog |
| 3D elements need Modern Professional or higher | Performance and budget |
| Bespoke design is not offered on Essential Studio or the Christmas edition | It would stop being that theme |
| A landing page is always one page | By definition |
| More pages than the theme's limit, "something else", or a total above $20,000 | Shown as "custom quote" instead of a number |

Every estimate is labelled "preliminary estimate" and the site states that only a written quote is a confirmed price.

---

## 5. Ways to grow income, ethically

Common in the industry and supported by the research. None of them uses false scarcity, invented discounts or fake reviews.

| Idea | Typical numbers | Note |
| --- | --- | --- |
| Care plan after every launch | $89 to $250 per month; aim to keep monthly cancellations under 2% (S19, S20, S21) | The most reliable recurring income for a small studio. Already in the builder at $99 |
| Annual prepay | One month free is typical (S21) | Not yet on the site |
| Extra pages and features later | Priced from the same list | The price list already supports this |
| Referral thank-you | 10% off the referrer's next project is one example (from search results only, not verified) | Decide and write down the rule before offering it |
| Returning-client rate | No benchmark found | A small fixed discount on the second project is simple to explain |
| Seasonal edition | The Christmas theme, clearly marked as seasonal | Real, time-limited by nature. Archive it in `src/content/themes.ts` after the season |
| Brand kit with a website | $750 add-on | Raises the average project without pressure |

Not included, on purpose: countdown timers, "only 2 left" messages, crossed-out prices that were never charged, testimonials (none exist yet) and income claims.

---

## 6. Sources

Accessed 1 December 2026. Dates are those shown by each source.

| Ref | Source | Address | Date |
| --- | --- | --- | --- |
| S1 | Contra: Freelance web designer vs agency | https://contra.com/p/6AqqgZm6-freelance-web-designer-vs-agency-in-2026-a-cost-and-value-comparison | 2025, updated 2026 |
| S2 | Contra: Project vs hourly costs | https://contra.com/p/egmcgMv6-freelance-web-designer-costs-project-vs-hourly-2025 | 2025, updated 2026 |
| S3 | Contra: Payment schedules, deposits and milestones | https://contra.com/p/NAAvZWNm-web-design-payment-schedules-a-guide-to-deposits-and-milestones | 2025 |
| S4 | Fueler: Freelance web design rates | https://www.fueler.io/blog/freelance-web-design-rates-landing-page-vs-full-site | Oct 2025 |
| S5 | WebsiteSetup: Website cost | https://websitesetup.org/website-cost/ | Nov 2025 |
| S6 | FreshBooks: How much do web designers charge | https://www.freshbooks.com/hub/estimates/how-much-do-web-designers-charge | Aug 2026 |
| S7 | Clutch: Web design pricing | https://clutch.co/web-designers/pricing | Sep 2026 |
| S9 | OneNine: Website design pricing packages | https://onenine.com/website-design-pricing-packages/ | Jun 2026 |
| S10 | Redefine Web: Affordable website packages | https://redefineweb.com/blog/proven-affordable-website-packages-for-small-businesses/ | Mar 2026 |
| S11 | Dribbble service listing: Website in a week | https://dribbble.com/services/164310-Website-in-a-week | accessed |
| S12 | Utsubo: Premium website cost | https://www.utsubo.com/blog/premium-website-cost-budget-guide | Feb 2026 |
| S13 | Hon Tran: Animated website cost | https://www.hontran.dev/blog/animated-website-cost | Jun 2026 |
| S14 | LanderLab: Landing page cost | https://landerlab.io/blog/how-much-does-a-landing-page-cost | Nov 2024 |
| S15 | Avada: Shopify website cost | https://avada.io/blog/shopify-website-cost/ | Jun 2026 |
| S16 | Ecosire: Shopify store setup cost | https://ecosire.com/blog/shopify-store-setup-cost-2026 | Sep 2026 |
| S17 | ManyPixels: Logo design cost | https://www.manypixels.co/blog/brand-design/logo-design-cost-guide | Nov 2026 |
| S19 | The Admin Bar: Website care plans | https://theadminbar.com/what-is-a-website-care-plan-and-whats-included/ | updated Mar 2026 |
| S20 | WP Buffs: Plans | https://wpbuffs.com/plans/ | accessed |
| S21 | Seahawk: Selling care plans | https://seahawkmedia.com/guides/agencies/sell-wordpress-care-plans/ | Oct 2026 |
| S23 | dev.to: Deposit and milestone schedules | https://dev.to/olubunminelson/how-to-structure-a-deposit-and-milestone-payment-schedule-for-fixed-price-freelance-projects-ghj | undated |

Limits of this research: it was desk research over one session. It did not survey competitors in your own city, and several sources sell web design themselves. Before approving prices, look at three to five studios you would actually compete with.
