/**
 * Vantix Digital — prepares the photographs used in the four theme examples.
 *
 *   node scripts/optimize-theme-photos.mjs <folder>
 *
 * <folder> holds one sub-folder per picture, each with a "source.jpg" inside:
 *
 *   <folder>/essential-hero/source.jpg
 *   <folder>/luxury-kitchen/source.jpg
 *
 * For each one it writes two files into public/themes/:
 *   <name>.jpg      up to 1600 pixels wide, between about 150 and 350 KB
 *   <name>-sm.jpg   640 pixels wide, for the small store thumbnails
 *
 * Camera details (EXIF, location) are removed. The originals are not changed.
 * Where each picture came from is recorded in docs/LICENSES.md.
 *
 * It uses "sharp", the image library that is installed together with Next.js.
 */
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error('The "sharp" image library was not found. Run "npm install" first, then try again.');
  process.exit(1);
}

const input = process.argv[2] ? resolve(process.argv[2]) : null;
if (!input || !existsSync(input)) {
  console.error("Usage: node scripts/optimize-theme-photos.mjs <folder with one sub-folder per picture>");
  process.exit(1);
}

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "themes");
mkdirSync(OUT, { recursive: true });

const MIN = 150 * 1024;
const MAX = 350 * 1024;
const encode = (source, width, quality) =>
  sharp(source).rotate().resize({ width, withoutEnlargement: true }).jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();

for (const name of readdirSync(input).sort()) {
  if (!/^[a-z0-9-]+$/.test(name)) continue;
  const source = join(input, name, "source.jpg");
  if (!existsSync(source) || !statSync(source).isFile()) continue;

  // Start at a good quality and step down until the file is under the upper limit.
  let quality = 84;
  let large = await encode(source, 1600, quality);
  while (large.length > MAX && quality > 58) {
    quality -= 4;
    large = await encode(source, 1600, quality);
  }
  // A very plain picture can come out tiny: give it more quality, up to a ceiling.
  while (large.length < MIN && quality < 94) {
    quality += 3;
    large = await encode(source, 1600, quality);
  }
  await sharp(large).toFile(join(OUT, `${name}.jpg`));

  const small = await encode(source, 640, 72);
  await sharp(small).toFile(join(OUT, `${name}-sm.jpg`));

  const { width, height } = await sharp(large).metadata();
  console.log(`${name.padEnd(20)} ${width}x${height}  ${(large.length / 1024).toFixed(0).padStart(4)} KB (quality ${quality})   small ${(small.length / 1024).toFixed(0)} KB`);
}
