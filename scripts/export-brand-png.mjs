/**
 * Vantlix Digital — PNG exports of the brand SVG files.
 *
 *   npm run brand:png
 *
 * Writes into public/brand/:
 *   - the icons the website needs (favicon, home-screen icons, social avatar)
 *   - png/  transparent-background copies of every logo, for use in documents,
 *           social media and anywhere that does not accept SVG
 *
 * Run it again whenever an SVG in public/brand/ changes.
 *
 * It uses "sharp", the image library that is installed together with Next.js,
 * so no extra package is required.
 */
import { mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error('The "sharp" image library was not found. Run "npm install" first, then try again.');
  process.exit(1);
}

const BRAND = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "brand");
const PNG = join(BRAND, "png");
mkdirSync(PNG, { recursive: true });

const render = (source, target, width, height) =>
  sharp(join(BRAND, source), { density: 300 })
    .resize(width, height, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(target);

// 1. Icons used by the website (square, with their own background).
const icons = [
  ["vantlix-digital-avatar.svg", "vantlix-digital-avatar-1024.png", 1024], // social profile picture
  ["vantlix-digital-avatar-light.svg", "vantlix-digital-avatar-light-1024.png", 1024],
  ["vantlix-digital-avatar.svg", "icon-512.png", 512], // web app manifest
  ["vantlix-digital-avatar.svg", "icon-192.png", 192], // web app manifest
  ["vantlix-digital-avatar.svg", "apple-touch-icon.png", 180], // iOS home screen
  ["vantlix-digital-favicon.svg", "favicon-48.png", 48], // browsers without SVG favicon support
];
for (const [source, output, size] of icons) {
  await render(source, join(BRAND, output), size, size);
}

// 2. Transparent PNG copies of every logo, emblem and wordmark.
const widths = { "logo-horizontal": 2400, "logo-stacked": 1600, "wordmark-stacked": 1600, wordmark: 2400, emblem: 1024 };
let count = 0;
for (const file of readdirSync(BRAND)) {
  const match = /^vantlix-digital-(logo-horizontal|logo-stacked|wordmark-stacked|wordmark|emblem)-(\w+)\.svg$/.exec(file);
  if (!match) continue;
  await render(file, join(PNG, file.replace(".svg", ".png")), widths[match[1]], null);
  count += 1;
}

console.log(`wrote ${icons.length} icons to public/brand/ and ${count} transparent PNG logos to public/brand/png/`);
