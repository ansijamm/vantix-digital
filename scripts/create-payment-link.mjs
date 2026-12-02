/**
 * Vantlix Digital — create a signed payment link for an agreed amount.
 *
 *   npm run pay-link -- --ref VD-261201-ABC123 --amount 600 --label "Deposit" --days 14
 *
 *   --ref     the project reference from the request email
 *   --amount  the amount in dollars (for example 600 or 1450.50)
 *   --label   what the payment is for (shown to the customer)
 *   --days    how long the link stays valid (default 14)
 *   --site    your website address (default: NEXT_PUBLIC_SITE_URL or http://localhost:3000)
 *
 * The link is signed with PAYMENT_LINK_SECRET from .env.local (or from the
 * environment). Create that secret once with:
 *
 *   npm run pay-link -- --new-secret
 *
 * Send the printed link to the customer only after they have accepted a
 * written quote. The amount cannot be changed without breaking the link.
 */
import { createHmac, randomBytes } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const option = (name) => {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? undefined : args[index + 1];
};

if (args.includes("--new-secret")) {
  console.log("Add this line to .env.local and to your host's environment variables. Keep it private.\n");
  console.log(`PAYMENT_LINK_SECRET=${randomBytes(32).toString("base64url")}`);
  process.exit(0);
}

// Read .env.local without printing anything from it.
const env = { ...process.env };
const envFile = join(root, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/.exec(line);
    if (match && env[match[1]] === undefined) env[match[1]] = match[2];
  }
}

const secret = env.PAYMENT_LINK_SECRET?.trim();
if (!secret) {
  console.error('PAYMENT_LINK_SECRET is not set. Run "npm run pay-link -- --new-secret" first.');
  process.exit(1);
}

const ref = (option("ref") ?? "").trim().toUpperCase();
const dollars = Number(option("amount"));
const label = (option("label") ?? "Project payment").trim();
const days = Number(option("days") ?? 14);
const site = (option("site") ?? env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

if (!/^[A-Z0-9-]{4,40}$/.test(ref)) {
  console.error("--ref must be 4 to 40 capital letters, digits or hyphens, for example VD-261201-ABC123.");
  process.exit(1);
}
if (!Number.isFinite(dollars) || dollars < 1 || dollars > 50000) {
  console.error("--amount must be a number of dollars between 1 and 50000.");
  process.exit(1);
}
if (label.length < 1 || label.length > 80) {
  console.error("--label must be between 1 and 80 characters.");
  process.exit(1);
}
if (!Number.isFinite(days) || days < 1 || days > 90) {
  console.error("--days must be between 1 and 90.");
  process.exit(1);
}

const request = { ref, amount: Math.round(dollars * 100), label, exp: Math.floor(Date.now() / 1000) + Math.round(days * 86400) };
const body = Buffer.from(JSON.stringify(request)).toString("base64url");
const token = `${body}.${createHmac("sha256", secret).update(body).digest("base64url")}`;

console.log(`Payment link for ${ref}: $${(request.amount / 100).toFixed(2)} ("${label}"), valid for ${days} days\n`);
console.log(`${site}/pay/${token}`);
