/**
 * Vantlix Digital — brand asset generator (the editable source of the logo).
 *
 * Draws the emblem and the VANTLIX DIGITAL wordmark from the geometry in this
 * file and writes every SVG logo file into public/brand/.
 *
 *   npm run brand        writes the SVG files
 *   npm run brand:png    exports transparent PNG copies and the icons
 *
 * The website only ever reads the SVG files in public/brand/. It never imports
 * this script. If a designer later supplies finished logo files, save them into
 * public/brand/ under the same file names and stop running this script.
 *
 * File names:  vantlix-digital-<lockup>-<finish>.svg
 *   lockups   logo-horizontal · logo-stacked · emblem · wordmark · wordmark-stacked
 *   finishes  silver (metallic, for dark backgrounds)
 *             white  (flat, for dark backgrounds)
 *             graphite (metallic, for light backgrounds)
 *             black  (flat, for light backgrounds)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "brand");
mkdirSync(OUT, { recursive: true });

const NAME = "Vantlix Digital";
const FILE = "vantlix-digital";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const n = (value) => String(Math.round(value * 100) / 100);
const place = (points, s = 1, dx = 0, dy = 0) => points.map(([x, y]) => [x * s + dx, y * s + dy]);
const poly = (points) => "M" + points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L") + "Z";
const P = (points, x, y, s) => poly(place(points, s, x, y));

const bbox = (lists) => {
  const xs = lists.flat().map((p) => p[0]);
  const ys = lists.flat().map((p) => p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
};

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const INK = "#050506";
const CARBON = "#0a0a0c";
const WHITE = "#ffffff";

/* ------------------------------------------------------------------ */
/* Emblem — "the Vantage Cut"                                          */
/*                                                                     */
/* A bold blade on the left and a fine V nested against it, separated  */
/* by one precise hairline cut. The outer contour is a symmetric V; the */
/* weight contrast (thick left, fine right) comes from classical       */
/* high-contrast lettering.                                            */
/* ------------------------------------------------------------------ */

/**
 * @param T    horizontal thickness of the bold blade
 * @param t    horizontal thickness of the fine V strokes
 * @param g    horizontal width of the cut between them
 * @param k    slope of the strokes (horizontal run per unit of height)
 * @param top  y of the top edge
 * @param tip  [x, y] of the bottom point
 */
function emblem({ T = 20, t = 9, g = 4.5, k = 0.45, top = 14, tip = [60, 106] } = {}) {
  const drop = (g + T) / (2 * k);
  const H = tip[1] - top - drop;
  const qx = tip[0] + k * drop;
  const qy = tip[1] - drop;
  const half = k * H;
  return {
    blade: [
      [qx - half - g - T, top],
      [qx - half - g, top],
      [qx - g / 2, qy + g / (2 * k)],
      tip,
    ],
    veeLeft: [
      [qx - half, top],
      [qx - half + t, top],
      [qx, qy - t / k],
      [qx, qy],
    ],
    veeRight: [
      [qx, qy - t / k],
      [qx + half - t, top],
      [qx + half, top],
      [qx, qy],
    ],
    vee: [
      [qx - half, top],
      [qx - half + t, top],
      [qx, qy - t / k],
      [qx + half - t, top],
      [qx + half, top],
      [qx, qy],
    ],
  };
}

/** Scale and centre an emblem inside a rectangle. */
function fitEmblem(geometry, rect) {
  const b = bbox([geometry.blade, geometry.vee]);
  const s = Math.min(rect.w / b.w, rect.h / b.h);
  const dx = rect.x + (rect.w - b.w * s) / 2 - b.x * s;
  const dy = rect.y + (rect.h - b.h * s) / 2 - b.y * s;
  return Object.fromEntries(Object.entries(geometry).map(([key, pts]) => [key, place(pts, s, dx, dy)]));
}

/* ------------------------------------------------------------------ */
/* Wordmark — VANTLIX (bold, custom-drawn) + DIGITAL (light)            */
/* Every letter is drawn on a 100-unit cap height. No font is used.     */
/* ------------------------------------------------------------------ */

const BOLD = [
  ["V", 0, (x, y, s) => P([[0, 0], [19.8, 0], [50, 65.65], [80.2, 0], [100, 0], [54, 100], [46, 100]], x, y, s)],
  [
    "A",
    68.3,
    (x, y, s) =>
      P([[46, 0], [54, 0], [100, 100], [80.2, 100], [71, 80], [29, 80], [19.8, 100], [0, 100]], x, y, s) +
      P([[50, 34.35], [64.56, 66], [35.44, 66]], x, y, s),
  ],
  [
    "N",
    178.3,
    (x, y, s) =>
      P([[0, 100], [0, 0], [22, 0], [74, 74.29], [74, 0], [92, 0], [92, 100], [70, 100], [18, 25.71], [18, 100]], x, y, s),
  ],
  ["T", 282.3, (x, y, s) => P([[0, 0], [88, 0], [88, 16], [53, 16], [53, 100], [35, 100], [35, 16], [0, 16]], x, y, s)],
  ["L", 378.3, (x, y, s) => P([[0, 0], [18, 0], [18, 84], [72, 84], [72, 100], [0, 100]], x, y, s)],
  ["I", 460.3, (x, y, s) => P([[0, 0], [18, 0], [18, 100], [0, 100]], x, y, s)],
  [
    "X",
    490.3,
    (x, y, s) =>
      P(
        [[0, 0], [22.4, 0], [48, 34.78], [73.6, 0], [96, 0], [59.2, 50], [96, 100], [73.6, 100], [48, 65.22], [22.4, 100], [0, 100], [36.8, 50]],
        x,
        y,
        s,
      ),
  ],
];
const VANTLIX_W = 586.3;
const vantlix = (x = 0, y = 0, s = 1) => BOLD.map(([, ox, build]) => build(x + ox * s, y, s)).join("");

const LIGHT = {
  D: {
    w: 90,
    d: (x, y, s) =>
      `M${n(x)} ${n(y)}H${n(x + 40 * s)}A${n(50 * s)} ${n(50 * s)} 0 0 1 ${n(x + 40 * s)} ${n(y + 100 * s)}H${n(x)}Z` +
      `M${n(x + 10 * s)} ${n(y + 10 * s)}H${n(x + 40 * s)}A${n(40 * s)} ${n(40 * s)} 0 0 1 ${n(x + 40 * s)} ${n(y + 90 * s)}H${n(x + 10 * s)}Z`,
  },
  I: { w: 10, d: (x, y, s) => P([[0, 0], [10, 0], [10, 100], [0, 100]], x, y, s) },
  G: {
    w: 100,
    d: (x, y, s) =>
      `M${n(x + 90.45 * s)} ${n(y + 20.61 * s)}A${n(50 * s)} ${n(50 * s)} 0 1 0 ${n(x + 99.75 * s)} ${n(y + 45 * s)}` +
      `H${n(x + 56 * s)}V${n(y + 55 * s)}H${n(x + 89.69 * s)}` +
      `A${n(40 * s)} ${n(40 * s)} 0 1 1 ${n(x + 82.36 * s)} ${n(y + 26.49 * s)}Z`,
  },
  T: { w: 84, d: (x, y, s) => P([[0, 0], [84, 0], [84, 10], [47, 10], [47, 100], [37, 100], [37, 10], [0, 10]], x, y, s) },
  A: {
    w: 90,
    d: (x, y, s) =>
      P([[41, 0], [49, 0], [90, 100], [79.19, 100], [66.89, 70], [23.11, 70], [10.81, 100], [0, 100]], x, y, s) +
      P([[45, 16.61], [62.79, 60], [27.21, 60]], x, y, s),
  },
  L: { w: 66, d: (x, y, s) => P([[0, 0], [10, 0], [10, 90], [66, 90], [66, 100], [0, 100]], x, y, s) },
};

/** DIGITAL with optical letter-spacing for the one-line lockup. */
const DIGITAL_LINE = [["D", 0], ["I", 120], ["G", 164], ["I", 294], ["T", 338], ["A", 444], ["L", 554]];
const DIGITAL_W = 620;
const digitalLine = (x = 0, y = 0, s = 1) => DIGITAL_LINE.map(([ch, ox]) => LIGHT[ch].d(x + ox * s, y, s)).join("");

/** DIGITAL stretched to an exact width (sits under VANTLIX in the stacked lockups). */
function digitalJustified(x, y, s, width) {
  const letters = ["D", "I", "G", "I", "T", "A", "L"];
  const inked = letters.reduce((sum, ch) => sum + LIGHT[ch].w * s, 0);
  const gap = (width - inked) / (letters.length - 1);
  let cursor = x;
  return letters
    .map((ch) => {
      const d = LIGHT[ch].d(cursor, y, s);
      cursor += LIGHT[ch].w * s + gap;
      return d;
    })
    .join("");
}

/* Fixed proportions shared by every lockup. */
const WORD_GAP = 62; // between VANTLIX and DIGITAL on one line
const LINE_W = VANTLIX_W + WORD_GAP + DIGITAL_W; // 1268.3
const STACK_GAP = 46; // between VANTLIX and DIGITAL when stacked
const STACK_S = 0.34; // size of DIGITAL when stacked
const STACK_H = 100 + STACK_GAP + 100 * STACK_S; // 180

/* ------------------------------------------------------------------ */
/* Finishes                                                            */
/* ------------------------------------------------------------------ */

const gradient = (id, x1, y1, x2, y2, stops, units = "") =>
  `\n    <linearGradient id="${id}"${units} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  stops.map(([offset, color]) => `\n      <stop offset="${offset}" stop-color="${color}"/>`).join("") +
  `\n    </linearGradient>`;

const metal = (tones) => ({
  metallic: true,
  emblemDefs: (id) =>
    gradient(`${id}-blade`, 0, 0, 1, 1, tones.blade) +
    gradient(`${id}-shade`, 0, 0, 1, 1, tones.shade) +
    gradient(`${id}-light`, 1, 0, 0, 1, tones.light),
  emblem: (geo, id) => `
  <path d="${poly(geo.blade)}" fill="url(#${id}-blade)"/>
  <path d="${poly(geo.veeLeft)}" fill="url(#${id}-shade)"/>
  <path d="${poly(geo.veeRight)}" fill="url(#${id}-light)"/>`,
  wordDefs: (id, y1, y2) => gradient(`${id}-word`, 0, n(y1), 0, n(y2), tones.word, ' gradientUnits="userSpaceOnUse"'),
  word: (id) => `url(#${id}-word)`,
  descriptor: tones.descriptor,
});

const flat = (color) => ({
  metallic: false,
  emblemDefs: () => "",
  emblem: (geo) => `
  <path d="${poly(geo.blade)}" fill="${color}"/>
  <path d="${poly(geo.vee)}" fill="${color}"/>`,
  wordDefs: () => "",
  word: () => color,
  descriptor: color,
});

const FINISHES = {
  // Metallic silver, for dark backgrounds. The primary logo.
  silver: metal({
    blade: [[0, "#ffffff"], [0.42, "#dcdee2"], [1, "#9da0a7"]],
    shade: [[0, "#9a9da4"], [1, "#5d6067"]],
    light: [[0, "#f6f7f8"], [1, "#a8abb1"]],
    word: [[0, "#fcfcfd"], [0.5, "#d3d5d9"], [1, "#9b9ea5"]],
    descriptor: "#a9acb2",
  }),
  // Flat white, for dark backgrounds, single-colour print and masks.
  white: flat(WHITE),
  // Dark metal, for white and light backgrounds.
  graphite: metal({
    blade: [[0, "#3a3a40"], [0.5, "#17171a"], [1, "#050506"]],
    shade: [[0, "#8a8d94"], [1, "#5d6067"]],
    light: [[0, "#17171a"], [1, "#44464c"]],
    word: [[0, "#2b2b30"], [0.5, "#111113"], [1, "#050506"]],
    descriptor: "#5d6067",
  }),
  // Flat black, for light backgrounds and single-colour print.
  black: flat(INK),
};

/* ------------------------------------------------------------------ */
/* Lockups                                                             */
/* ------------------------------------------------------------------ */

const svg = (w, h, body, defs = "", title = NAME) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" role="img" aria-label="${title}">
  <title>${title}</title>${defs ? `\n  <defs>${defs}\n  </defs>` : ""}${body}
</svg>
`;

const files = {};
const base = emblem();

for (const [finish, f] of Object.entries(FINISHES)) {
  const id = finish[0];

  // Emblem on its own. The white version is also the outline of the 3D hero emblem.
  files[`${FILE}-emblem-${finish}.svg`] = svg(120, 120, f.emblem(base, id), f.emblemDefs(id), `${NAME} emblem`);

  // Wordmark, one line: VANTLIX DIGITAL.
  files[`${FILE}-wordmark-${finish}.svg`] = svg(
    LINE_W,
    100,
    `
  <path fill-rule="evenodd" fill="${f.word(id)}" d="${vantlix()}"/>
  <path fill-rule="evenodd" fill="${f.descriptor}" d="${digitalLine(VANTLIX_W + WORD_GAP, 0)}"/>`,
    f.wordDefs(id, 0, 100),
  );

  // Wordmark, stacked: VANTLIX above DIGITAL.
  files[`${FILE}-wordmark-stacked-${finish}.svg`] = svg(
    VANTLIX_W,
    STACK_H,
    `
  <path fill-rule="evenodd" fill="${f.word(id)}" d="${vantlix()}"/>
  <path fill-rule="evenodd" fill="${f.descriptor}" d="${digitalJustified(0, 100 + STACK_GAP, STACK_S, VANTLIX_W)}"/>`,
    f.wordDefs(id, 0, 100),
  );

  // Horizontal logo: emblem + VANTLIX DIGITAL on one line. Used in the website header.
  {
    const H = 150;
    const fitted = fitEmblem(base, { x: 0, y: 0, w: 9999, h: H });
    const box = bbox([fitted.blade, fitted.vee]);
    const mark = Object.fromEntries(Object.entries(fitted).map(([key, pts]) => [key, place(pts, 1, -box.x, 0)]));
    const wordX = box.w + 58;
    files[`${FILE}-logo-horizontal-${finish}.svg`] = svg(
      wordX + LINE_W,
      H,
      `${f.emblem(mark, id)}
  <path fill-rule="evenodd" fill="${f.word(id)}" d="${vantlix(wordX, 25)}"/>
  <path fill-rule="evenodd" fill="${f.descriptor}" d="${digitalLine(wordX + VANTLIX_W + WORD_GAP, 25)}"/>`,
      f.emblemDefs(id) + f.wordDefs(id, 25, 125),
    );
  }

  // Stacked logo: emblem above VANTLIX above DIGITAL. For covers and promotional material.
  {
    const markH = 190;
    const mark = fitEmblem(base, { x: 0, y: 0, w: VANTLIX_W, h: markH });
    const wordY = markH + 64;
    files[`${FILE}-logo-stacked-${finish}.svg`] = svg(
      VANTLIX_W,
      wordY + STACK_H,
      `${f.emblem(mark, id)}
  <path fill-rule="evenodd" fill="${f.word(id)}" d="${vantlix(0, wordY)}"/>
  <path fill-rule="evenodd" fill="${f.descriptor}" d="${digitalJustified(0, wordY + 100 + STACK_GAP, STACK_S, VANTLIX_W)}"/>`,
      f.emblemDefs(id) + f.wordDefs(id, wordY, wordY + 100),
    );
  }
}

// Social profile icon: square tile, safe inside a circular crop. Dark and light.
{
  const S = 1024;
  const mark = fitEmblem(base, { x: 0, y: S * 0.27, w: S, h: S * 0.46 });
  const silver = FINISHES.silver;
  files[`${FILE}-avatar.svg`] = svg(
    S,
    S,
    `
  <rect width="${S}" height="${S}" fill="${INK}"/>
  <rect width="${S}" height="${S}" fill="url(#a-glow)"/>${silver.emblem(mark, "a")}`,
    `
    <radialGradient id="a-glow" cx="0.5" cy="0.32" r="0.62">
      <stop offset="0" stop-color="#26262b"/>
      <stop offset="1" stop-color="${INK}" stop-opacity="0"/>
    </radialGradient>` + silver.emblemDefs("a"),
  );

  const graphite = FINISHES.graphite;
  files[`${FILE}-avatar-light.svg`] = svg(
    S,
    S,
    `
  <rect width="${S}" height="${S}" fill="#f5f5f6"/>${graphite.emblem(mark, "l")}`,
    graphite.emblemDefs("l"),
  );
}

// Browser favicon: bolder cut so the emblem stays legible at 16 px.
{
  const S = 64;
  const bold = emblem({ T: 22, t: 12, g: 6.5 });
  const mark = fitEmblem(bold, { x: 10, y: 10, w: S - 20, h: S - 20 });
  const silver = FINISHES.silver;
  files[`${FILE}-favicon.svg`] = svg(
    S,
    S,
    `
  <rect width="${S}" height="${S}" rx="14" fill="${CARBON}"/>${silver.emblem(mark, "f")}`,
    silver.emblemDefs("f"),
  );
}

// Weight studies of the emblem, kept for review on the /brand page. Not used elsewhere.
{
  mkdirSync(join(OUT, "studies"), { recursive: true });
  const studies = { fine: { T: 15, t: 7, g: 4 }, standard: {}, bold: { T: 24, t: 12, g: 6 } };
  const silver = FINISHES.silver;
  for (const [label, params] of Object.entries(studies)) {
    files[`studies/${FILE}-emblem-study-${label}.svg`] = svg(
      120,
      120,
      silver.emblem(emblem(params), "s"),
      silver.emblemDefs("s"),
      `${NAME} emblem study, ${label}`,
    );
  }
}

for (const [name, contents] of Object.entries(files)) {
  writeFileSync(join(OUT, name), contents, "utf8");
}
console.log(`wrote ${Object.keys(files).length} SVG files to public/brand/`);
console.log(`wordmark proportions: one line ${n(LINE_W)} / 100, stacked ${n(VANTLIX_W)} / ${n(STACK_H)}`);
