/**
 * Vantlix Digital — brand asset generator (the editable source of the logo).
 *
 * Draws the Wing emblem and the VANTLIX DIGITAL wordmark from the numbers in
 * this file and writes every SVG logo file into public/brand/.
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
 *   finishes  silver   polished chrome, for dark backgrounds (the primary logo)
 *             white    flat, for dark backgrounds
 *             graphite dark chrome, for light backgrounds
 *             black    flat, for light backgrounds
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "brand");
mkdirSync(OUT, { recursive: true });

const NAME = "Vantlix Digital";
const FILE = "vantlix-digital";
const INK = "#050506";
const CARBON = "#0a0a0c";

const n = (value) => String(Math.round(value * 100) / 100);
const poly = (points) => "M" + points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L") + "Z";
const move = (points, dx = 0, dy = 0, s = 1) => points.map(([x, y]) => [x * s + dx, y * s + dy]);

/* ------------------------------------------------------------------ */
/* Emblem — "the Wing"                                                 */
/*                                                                     */
/* One solid V whose arms open into two blades. Drawn in a 120-unit    */
/* wide box. Change the numbers to adjust its proportions.             */
/* ------------------------------------------------------------------ */

/**
 * @param T     thickness of the V's arms, measured horizontally
 * @param k     slope of the arms (horizontal run per unit of height)
 * @param top   y of the flat top edge
 * @param root  y where each wing joins its arm (larger = thicker wings)
 * @param tip   [x, y] of the bottom point
 */
function wing({ T = 19, k = 0.42, top = 24, root = 38, tip = [60, 104] } = {}) {
  const innerTop = tip[0] - k * (tip[1] - top) + T;
  const innerApex = tip[1] - T / k;
  const rootX = tip[0] - k * (tip[1] - root);
  const left = [[0, top], [innerTop, top], [tip[0], innerApex], tip, [rootX, root]];
  const flip = ([x, y]) => [2 * tip[0] - x, y];
  return {
    left,
    right: left.map(flip),
    whole: [[0, top], [innerTop, top], [tip[0], innerApex], flip([innerTop, top]), flip([0, top]), flip([rootX, root]), tip, [rootX, root]],
  };
}

const bounds = (shape) => {
  const xs = shape.map((p) => p[0]);
  const ys = shape.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
};

/** Scales and places an emblem inside a rectangle. `align` is "center" or "left". */
function fit(emblem, rect, align = "center") {
  const b = bounds(emblem.whole);
  const s = Math.min(rect.w / b.w, rect.h / b.h);
  const dx = rect.x + (align === "left" ? 0 : (rect.w - b.w * s) / 2) - b.x * s;
  const dy = rect.y + (rect.h - b.h * s) / 2 - b.y * s;
  return Object.fromEntries(Object.entries(emblem).map(([key, points]) => [key, move(points, dx, dy, s)]));
}

/* ------------------------------------------------------------------ */
/* Lettering — every letter drawn from straight strokes and arcs, at   */
/* any stroke weight. Cap height is 100 units. No font is used.        */
/* ------------------------------------------------------------------ */

function glyphs(w) {
  const bar = w * 0.88; // horizontal strokes are drawn slightly lighter than vertical ones
  const set = {};

  // V and A share their diagonals.
  {
    const W = 100;
    const flat = Math.max(1.5, w * 0.22);
    const k = (W / 2 - flat) / 100;
    const th = w * Math.sqrt(1 + k * k);
    const inner = (W / 2 - th) / k;
    set.V = { w: W, flat, shapes: [[[0, 0], [th, 0], [W / 2, inner], [W - th, 0], [W, 0], [W / 2 + flat, 100], [W / 2 - flat, 100]]] };

    const crossBottom = 80;
    const crossTop = crossBottom - w * 0.78;
    const edge = (y) => th + k * (100 - y);
    set.A = {
      w: W,
      shapes: [
        [[W / 2 - flat, 0], [W / 2 + flat, 0], [W, 100], [W - th, 100], [W - edge(crossBottom), crossBottom], [edge(crossBottom), crossBottom], [th, 100], [0, 100]],
        [[W / 2, 100 - inner], [W - edge(crossTop), crossTop], [edge(crossTop), crossTop]],
      ],
    };
  }

  // N
  {
    const W = 74 + w;
    let d = w * 1.2;
    for (let i = 0; i < 10; i += 1) d = w * Math.sqrt(1 + ((W - d) / 100) ** 2);
    const k = (W - d) / 100;
    set.N = { w: W, shapes: [[[0, 100], [0, 0], [d, 0], [W - w, (W - w - d) / k], [W - w, 0], [W, 0], [W, 100], [W - d, 100], [w, w / k], [w, 100]]] };
  }

  set.T = { w: 88, shapes: [[[0, 0], [88, 0], [88, bar], [44 + w / 2, bar], [44 + w / 2, 100], [44 - w / 2, 100], [44 - w / 2, bar], [0, bar]]] };
  set.L = { w: 72, shapes: [[[0, 0], [w, 0], [w, 100 - bar], [72, 100 - bar], [72, 100], [0, 100]]] };
  set.I = { w, shapes: [[[0, 0], [w, 0], [w, 100], [0, 100]]] };

  // X
  {
    const W = 96;
    let t = w * 1.2;
    for (let i = 0; i < 10; i += 1) t = w * Math.sqrt(1 + ((W - t) / 100) ** 2);
    const k = (W - t) / 100;
    const notch = (W - 2 * t) / (2 * k);
    set.X = {
      w: W,
      shapes: [[[0, 0], [t, 0], [W / 2, notch], [W - t, 0], [W, 0], [t + 50 * k, 50], [W, 100], [W - t, 100], [W / 2, 100 - notch], [t, 100], [0, 100], [50 * k, 50]]],
    };
  }

  // D and G contain curves, so they are written as path text.
  set.D = {
    w: 90,
    path: (x, y, s) =>
      `M${n(x)} ${n(y)}H${n(x + 40 * s)}A${n(50 * s)} ${n(50 * s)} 0 0 1 ${n(x + 40 * s)} ${n(y + 100 * s)}H${n(x)}Z` +
      `M${n(x + w * s)} ${n(y + bar * s)}H${n(x + 40 * s)}A${n((50 - w) * s)} ${n((50 - bar) * s)} 0 0 1 ${n(x + 40 * s)} ${n(y + (100 - bar) * s)}H${n(x + w * s)}Z`,
  };
  {
    const r = 50 - w;
    const cos = Math.cos((36 * Math.PI) / 180);
    const sin = Math.sin((36 * Math.PI) / 180);
    const outerEnd = 50 + Math.sqrt(2500 - (bar / 2) ** 2);
    const innerEnd = 50 + Math.sqrt(r * r - (bar / 2) ** 2);
    set.G = {
      w: 100,
      path: (x, y, s) =>
        `M${n(x + (50 + 50 * cos) * s)} ${n(y + (50 - 50 * sin) * s)}A${n(50 * s)} ${n(50 * s)} 0 1 0 ${n(x + outerEnd * s)} ${n(y + (50 - bar / 2) * s)}` +
        `H${n(x + 54 * s)}V${n(y + (50 + bar / 2) * s)}H${n(x + innerEnd * s)}` +
        `A${n(r * s)} ${n(r * s)} 0 1 1 ${n(x + (50 + r * cos) * s)} ${n(y + (50 - r * sin) * s)}Z`,
    };
  }

  return set;
}

const drawGlyph = (glyph, x, y, s) => (glyph.path ? glyph.path(x, y, s) : glyph.shapes.map((shape) => poly(move(shape, x, y, s))).join(""));

/** Optical spacing: how much of the normal gap each pair of letters gets. */
const PAIRS = { AN: 0.7, NT: 0.85, TL: 0.6, LI: 0.7, IX: 0.85, TA: 0.65, AL: 0.6 };

/** Lays out a word and returns its path text and width. `gap` is the space between letters. */
function word(text, set, gap, x = 0, y = 0, s = 1) {
  let cursor = 0;
  let d = "";
  [...text].forEach((ch, index) => {
    if (index > 0) {
      const previous = text[index - 1];
      // V followed by A: the two diagonals run parallel, so the A tucks under the V.
      cursor += previous + ch === "VA" ? 50 + set.V.flat + gap : set[previous].w + gap * (PAIRS[previous + ch] ?? 1);
    }
    d += drawGlyph(set[ch], x + cursor * s, y, s);
  });
  return { d, width: (cursor + set[text[text.length - 1]].w) * s };
}

/** Lays out a word stretched to an exact width, with equal gaps. */
function wordJustified(text, set, width, x, y, s) {
  const letters = [...text];
  const inked = letters.reduce((sum, ch) => sum + set[ch].w * s, 0);
  const gap = (width - inked) / (letters.length - 1);
  let cursor = x;
  return letters
    .map((ch) => {
      const d = drawGlyph(set[ch], cursor, y, s);
      cursor += set[ch].w * s + gap;
      return d;
    })
    .join("");
}

/* The wordmark: VANTLIX heavy, DIGITAL light, both leaning forward. */
const SLANT = 12; // degrees
const TAN = Math.tan((SLANT * Math.PI) / 180);
const HEAVY = glyphs(19);
const LIGHT = glyphs(8);
const SMALL = glyphs(12); // DIGITAL when it sits small under VANTLIX
const VANTLIX = word("VANTLIX", HEAVY, 13);
const WORD_GAP = 58;
const DIGITAL = word("DIGITAL", LIGHT, 26, VANTLIX.width + WORD_GAP);
const LINE_W = VANTLIX.width + WORD_GAP + (DIGITAL.width) + TAN * 100;
const STACK_GAP = 46;
const STACK_S = 0.34;
const STACK_H = 100 + STACK_GAP + 100 * STACK_S;
const STACK_W = VANTLIX.width + TAN * STACK_H;

/** VANTLIX DIGITAL on one line. The slant moves the baseline left, so the group is pushed right to compensate. */
const line = (f, id, x, y) =>
  `\n  <g transform="translate(${n(x + TAN * 100)} ${n(y)}) skewX(${-SLANT})">` +
  `<path fill-rule="evenodd" fill="${f.word(id)}" d="${VANTLIX.d}"/>` +
  `<path fill-rule="evenodd" fill="${f.descriptor}" d="${DIGITAL.d}"/></g>`;

/** VANTLIX above DIGITAL. */
const stack = (f, id, x, y) =>
  `\n  <g transform="translate(${n(x + TAN * STACK_H)} ${n(y)}) skewX(${-SLANT})">` +
  `<path fill-rule="evenodd" fill="${f.word(id)}" d="${VANTLIX.d}"/>` +
  `<path fill-rule="evenodd" fill="${f.descriptor}" d="${wordJustified("DIGITAL", SMALL, VANTLIX.width, 0, 100 + STACK_GAP, STACK_S)}"/></g>`;

/* ------------------------------------------------------------------ */
/* Finishes                                                            */
/* ------------------------------------------------------------------ */

const stops = (list) => list.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join("");

/** Chrome: a bright surface with a dark horizon line across the middle. */
const chrome = (tones) => ({
  defs: (id) =>
    `\n    <linearGradient id="${id}-light" x1="0" y1="0" x2="0" y2="1">${stops(tones.light)}</linearGradient>` +
    `\n    <linearGradient id="${id}-mid" x1="0" y1="0" x2="0" y2="1">${stops(tones.mid)}</linearGradient>` +
    `\n    <linearGradient id="${id}-word" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">${stops(tones.word)}</linearGradient>`,
  emblem: (geo, id) => `
  <path d="${poly(geo.left)}" fill="url(#${id}-light)"/>
  <path d="${poly(geo.right)}" fill="url(#${id}-mid)"/>`,
  word: (id) => `url(#${id}-word)`,
  descriptor: tones.descriptor,
});

const flat = (color) => ({
  defs: () => "",
  emblem: (geo) => `\n  <path d="${poly(geo.whole)}" fill="${color}"/>`,
  word: () => color,
  descriptor: color,
});

const FINISHES = {
  // Polished chrome, for dark backgrounds. The primary logo.
  silver: chrome({
    light: [[0, "#ffffff"], [0.46, "#aeb1b8"], [0.5, "#55575e"], [0.56, "#dcdee2"], [1, "#8f9299"]],
    mid: [[0, "#c7c9ce"], [0.46, "#7c7e85"], [0.5, "#2b2b30"], [0.56, "#a4a7ad"], [1, "#5d6067"]],
    word: [[0, "#ffffff"], [0.46, "#b4b7bd"], [0.5, "#5d6067"], [0.56, "#e2e3e6"], [1, "#9da0a7"]],
    descriptor: "#b4b7bd",
  }),
  // Flat white, for dark backgrounds, single-color print and masks.
  white: flat("#ffffff"),
  // Dark chrome, for white and light backgrounds.
  graphite: chrome({
    light: [[0, "#5d6067"], [0.46, "#2b2b30"], [0.5, "#050506"], [0.56, "#44464c"], [1, "#17171a"]],
    mid: [[0, "#2b2b30"], [0.46, "#111113"], [0.5, "#000000"], [0.56, "#1a1a1d"], [1, "#050506"]],
    word: [[0, "#44464c"], [0.46, "#17171a"], [0.5, "#050506"], [0.56, "#2b2b30"], [1, "#111113"]],
    descriptor: "#5d6067",
  }),
  // Flat black, for light backgrounds and single-color print.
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
const base = wing();

for (const [finish, f] of Object.entries(FINISHES)) {
  const id = finish[0];

  // Emblem on its own, in a square. The white version is also the outline of the 3D hero emblem.
  files[`${FILE}-emblem-${finish}.svg`] = svg(120, 120, f.emblem(fit(base, { x: 6, y: 6, w: 108, h: 108 }), id), f.defs(id), `${NAME} emblem`);

  // Wordmark, one line: VANTLIX DIGITAL.
  files[`${FILE}-wordmark-${finish}.svg`] = svg(LINE_W, 100, line(f, id, 0, 0), f.defs(id));

  // Wordmark, stacked: VANTLIX above DIGITAL.
  files[`${FILE}-wordmark-stacked-${finish}.svg`] = svg(STACK_W, STACK_H, stack(f, id, 0, 0), f.defs(id));

  // Horizontal logo: emblem + VANTLIX DIGITAL on one line. Used in the website header.
  {
    const H = 150;
    const mark = fit(base, { x: 0, y: 12, w: 9999, h: 126 }, "left");
    const textX = bounds(mark.whole).w + 54;
    files[`${FILE}-logo-horizontal-${finish}.svg`] = svg(textX + LINE_W, H, f.emblem(mark, id) + line(f, id, textX, 25), f.defs(id));
  }

  // Stacked logo: emblem above the name. For covers and promotional material.
  {
    const markH = 150;
    const mark = fit(base, { x: 0, y: 0, w: STACK_W, h: markH });
    const textY = markH + 58;
    files[`${FILE}-logo-stacked-${finish}.svg`] = svg(STACK_W, textY + STACK_H, f.emblem(mark, id) + stack(f, id, 0, textY), f.defs(id));
  }
}

// Social profile icon: square tile, safe inside a circular crop. Dark and light.
{
  const S = 1024;
  const mark = fit(base, { x: S * 0.2, y: S * 0.2, w: S * 0.6, h: S * 0.6 });
  files[`${FILE}-avatar.svg`] = svg(
    S,
    S,
    `
  <rect width="${S}" height="${S}" fill="${INK}"/>
  <rect width="${S}" height="${S}" fill="url(#a-glow)"/>${FINISHES.silver.emblem(mark, "a")}`,
    `
    <radialGradient id="a-glow" cx="0.5" cy="0.34" r="0.62">
      <stop offset="0" stop-color="#26262b"/>
      <stop offset="1" stop-color="${INK}" stop-opacity="0"/>
    </radialGradient>` + FINISHES.silver.defs("a"),
  );
  files[`${FILE}-avatar-light.svg`] = svg(S, S, `\n  <rect width="${S}" height="${S}" fill="#f5f5f6"/>${FINISHES.graphite.emblem(mark, "l")}`, FINISHES.graphite.defs("l"));
}

// Browser favicon: heavier arms and wings so the emblem stays clear at 16 px.
{
  const S = 64;
  const mark = fit(wing({ T: 23, root: 42 }), { x: 7, y: 7, w: S - 14, h: S - 14 });
  files[`${FILE}-favicon.svg`] = svg(S, S, `\n  <rect width="${S}" height="${S}" rx="14" fill="${CARBON}"/>${FINISHES.silver.emblem(mark, "f")}`, FINISHES.silver.defs("f"));
}

for (const [name, contents] of Object.entries(files)) {
  writeFileSync(join(OUT, name), contents, "utf8");
}
console.log(`wrote ${Object.keys(files).length} SVG files to public/brand/`);
console.log(`wordmark proportions for src/app/globals.css: one line ${n(LINE_W)} / 100, stacked ${n(STACK_W)} / ${n(STACK_H)}`);
