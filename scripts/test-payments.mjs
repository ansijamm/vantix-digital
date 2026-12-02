/**
 * Vantlix Digital — self-check for the payment security code.
 *
 *   npm run test:payments
 *
 * Runs without Stripe and without a network connection. It proves that:
 *   - a payment link cannot be altered or reused after it expires
 *   - a message that does not carry Stripe's signature is refused
 *   - a live Stripe key is refused unless live payments are switched on deliberately
 */
import { createHmac } from "node:crypto";
import { createPayToken, paymentSettings, readPayToken, verifyStripeSignature } from "../src/lib/payments.ts";

let failed = 0;
const check = (name, condition) => {
  console.log(`${condition ? "pass" : "FAIL"}  ${name}`);
  if (!condition) failed += 1;
};

const secret = "local-test-secret";
const soon = Math.floor(Date.now() / 1000) + 3600;
const good = { ref: "VD-TEST-0001", amount: 60000, label: "Deposit", exp: soon };
const token = createPayToken(good, secret);

// Payment links
check("a genuine link is accepted", readPayToken(token, secret)?.amount === 60000);
check("a link signed with another secret is refused", readPayToken(token, "other-secret") === null);
check("an empty secret refuses everything", readPayToken(token, "") === null);

const [body, signature] = token.split(".");
const cheaper = Buffer.from(JSON.stringify({ ...good, amount: 100 })).toString("base64url");
check("changing the amount breaks the link", readPayToken(`${cheaper}.${signature}`, secret) === null);
check("a truncated signature is refused", readPayToken(`${body}.${signature.slice(0, -2)}`, secret) === null);
check("extra parts are refused", readPayToken(`${token}.x`, secret) === null);
check("an expired link is refused", readPayToken(createPayToken({ ...good, exp: soon - 7200 }, secret), secret) === null);
check("a zero amount is refused", readPayToken(createPayToken({ ...good, amount: 0 }, secret), secret) === null);
check("an unreasonable amount is refused", readPayToken(createPayToken({ ...good, amount: 999_999_999 }, secret), secret) === null);
check("a malformed reference is refused", readPayToken(createPayToken({ ...good, ref: "<script>" }, secret), secret) === null);
check("garbage is refused", readPayToken("not-a-token", secret) === null);

// Webhook signatures
const webhookSecret = "whsec_local_test";
const payload = JSON.stringify({ id: "evt_test_1", type: "checkout.session.completed" });
const stamp = (seconds) => Math.floor(Date.now() / 1000) + seconds;
const header = (time, key = webhookSecret, text = payload) =>
  `t=${time},v1=${createHmac("sha256", key).update(`${time}.${text}`).digest("hex")}`;

check("a correctly signed message is accepted", verifyStripeSignature(payload, header(stamp(0)), webhookSecret));
check("a message signed with the wrong secret is refused", !verifyStripeSignature(payload, header(stamp(0), "whsec_wrong"), webhookSecret));
check("a changed message is refused", !verifyStripeSignature(payload.replace("evt_test_1", "evt_test_2"), header(stamp(0)), webhookSecret));
check("a message older than five minutes is refused", !verifyStripeSignature(payload, header(stamp(-900)), webhookSecret));
check("a missing signature is refused", !verifyStripeSignature(payload, null, webhookSecret));
check("a malformed signature is refused", !verifyStripeSignature(payload, "v1=abc", webhookSecret));

// Live-payment switch
const withEnv = (values, run) => {
  const before = { ...process.env };
  Object.assign(process.env, values);
  const result = run();
  for (const key of Object.keys(values)) {
    if (before[key] === undefined) delete process.env[key];
    else process.env[key] = before[key];
  }
  return result;
};
check("no key means payments are off", withEnv({ STRIPE_SECRET_KEY: "", PAYMENTS_ALLOW_LIVE: "" }, () => paymentSettings().mode) === "off");
check("a test key means test mode", withEnv({ STRIPE_SECRET_KEY: "sk_test_example", PAYMENTS_ALLOW_LIVE: "" }, () => paymentSettings().mode) === "test");
check("a live key is blocked by default", withEnv({ STRIPE_SECRET_KEY: "sk_live_example", PAYMENTS_ALLOW_LIVE: "" }, () => paymentSettings().mode) === "live-blocked");
check("a live key works only with the explicit switch", withEnv({ STRIPE_SECRET_KEY: "sk_live_example", PAYMENTS_ALLOW_LIVE: "yes" }, () => paymentSettings().mode) === "live");

console.log(failed === 0 ? "\nAll payment security checks passed." : `\n${failed} check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
