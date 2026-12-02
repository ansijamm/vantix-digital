/**
 * Vantix Digital — read the orders and questions saved by the website.
 *
 *   npm run inbox                      list everything, newest first
 *   npm run inbox -- VD-261201-AB12CD  show one order or question in full
 *
 * The website saves every order and question in the ".data" folder (or the
 * folder named by DATA_DIR). This script only reads that folder. It changes
 * nothing and needs no internet connection.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = process.env.DATA_DIR?.trim() || join(ROOT, ".data");
const KINDS = ["orders", "inquiries", "payments"];
const wanted = process.argv[2]?.trim();

const money = (amount) => `$${Number(amount).toLocaleString("en-US")}`;

function load() {
  const found = [];
  for (const kind of KINDS) {
    const folder = join(DATA, kind);
    if (!existsSync(folder)) continue;
    for (const name of readdirSync(folder)) {
      const file = join(folder, name, "submission.json");
      if (!existsSync(file)) continue;
      try {
        found.push({ kind, folder: join(folder, name), record: JSON.parse(readFileSync(file, "utf8")) });
      } catch {
        console.error(`Could not read ${file}`);
      }
    }
  }
  return found.sort((a, b) => String(b.record.receivedAt).localeCompare(String(a.record.receivedAt)));
}

function summary({ kind, record }) {
  // Times are stored in UTC (world time).
  const when = `${String(record.receivedAt ?? "").replace("T", " ").slice(0, 16)} UTC`;
  if (kind === "orders") {
    const total = record.estimate?.customQuote ? "custom quote" : money(record.estimate?.total ?? 0);
    return `ORDER     ${record.reference}  ${when}  ${record.contact?.name} <${record.contact?.email}>  ${record.config?.theme}, ${total}`;
  }
  if (kind === "inquiries") {
    const first = String(record.inquiry?.message ?? "").replace(/\s+/g, " ").slice(0, 60);
    return `QUESTION  ${record.reference}  ${when}  ${record.inquiry?.name} <${record.inquiry?.email}>  "${first}"`;
  }
  return `PAYMENT   ${record.reference}  ${when}  ${(record.amountCents / 100).toFixed(2)} ${String(record.currency).toUpperCase()}  ${record.live ? "LIVE" : "TEST"}`;
}

function detail({ kind, folder, record }) {
  console.log(summary({ kind, record }));
  console.log("");
  if (kind === "orders") {
    const { contact, config, estimate, brief } = record;
    console.log(`Name:      ${contact.name}`);
    console.log(`Email:     ${contact.email}`);
    console.log(`Business:  ${contact.company || "not given"}`);
    console.log(`Phone:     ${contact.phone || "not given"}`);
    console.log("");
    console.log(`Website:   ${config.websiteType}, ${config.theme}, ${config.pages} page(s), design "${config.designLevel}", delivery "${config.timeline}"`);
    for (const line of estimate.lines) console.log(`  ${line.label}: ${line.amount === 0 ? "included" : money(line.amount)}`);
    for (const line of estimate.adjustments) console.log(`  ${line.label}: ${money(line.amount)}`);
    console.log(`  ESTIMATED TOTAL: ${estimate.customQuote ? `custom quote needed (selections ${money(estimate.total)})` : money(estimate.total)}`);
    for (const line of estimate.monthly) console.log(`  ${line.label}: ${money(line.amount)} per month`);
    console.log("");
    console.log(`Business and goals:\n${brief.business}\n`);
    if (brief.look) console.log(`Look and feel:\n${brief.look}\n`);
    if (brief.likedThemes?.length) console.log(`Liked examples: ${brief.likedThemes.join(", ")}\n`);
    if (brief.links?.length) console.log(`Websites they like (typed by the customer, check before opening):\n${brief.links.join("\n")}\n`);
    if (brief.likes) console.log(`Likes and dislikes:\n${brief.likes}\n`);
    if (brief.requests) console.log(`Other requests:\n${brief.requests}\n`);
    if (record.pictures?.length) console.log(`Pictures (${record.pictures.length}) are in:\n${folder}\n`);
  } else if (kind === "inquiries") {
    const { inquiry } = record;
    console.log(`Name:      ${inquiry.name}`);
    console.log(`Email:     ${inquiry.email}`);
    console.log(`Company:   ${inquiry.company || "not given"}`);
    console.log(`Needs:     ${inquiry.service || "not given"}`);
    console.log(`Timeline:  ${inquiry.timeline || "not given"}`);
    console.log(`\n${inquiry.message}\n`);
  } else {
    console.log(JSON.stringify(record, null, 2));
  }
  console.log(`Saved in: ${folder}`);
}

const all = load();

if (wanted) {
  const match = all.find((item) => String(item.record.reference).toLowerCase() === wanted.toLowerCase());
  if (!match) {
    console.error(`Nothing saved under the reference "${wanted}".`);
    process.exit(1);
  }
  detail(match);
} else if (all.length === 0) {
  console.log(`No orders or questions have been saved yet.\nFolder checked: ${DATA}`);
} else {
  const count = (kind) => all.filter((item) => item.kind === kind).length;
  console.log(`${count("orders")} order(s), ${count("inquiries")} question(s), ${count("payments")} payment notice(s). Newest first.\n`);
  for (const item of all) console.log(summary(item));
  console.log(`\nTo read one in full:  npm run inbox -- <reference>\nFolder: ${DATA}`);
}
