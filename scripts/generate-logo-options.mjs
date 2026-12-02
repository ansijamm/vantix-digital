/**
 * Vantlix Digital — three alternative logo directions, for review only.
 *
 *   node scripts/generate-logo-options.mjs
 *
 * Writes SVG files into public/brand/options/. They are shown on the /brand
 * page and are NOT used anywhere else on the website. When one direction is
 * chosen it is moved into scripts/generate-brand.mjs and this file is removed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "brand", "options");
mkdirSync(OUT, { recursive: true });

const NAME = "Vantlix Digital";
const n = (value) => String(Math.round(value * 100) / 100);
const poly = (points) => "M" + points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L") + "Z";
const move = (points, dx = 0, dy = 0, s = 1) => points.map(([x, y]) => [x * s + dx, y * s + dy]);
const mirror = (points) => points.map(([x, y]) => [120 - x, y]);

/* ------------------------------------------------------------------ */
/* Lettering: every letter drawn from straight strokes and arcs, at any */
/* stroke weight. Cap height is 100 units. No font is used.             */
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

/** Optical spacing: how much of the normal gap each pair of letters gets. */
const PAIRS = { AN: 0.7, NT: 0.85, TL: 0.6, LI: 0.7, IX: 0.85, TA: 0.65, AL: 0.6 };

/** Lays out a word and returns its path text and width. `gap` is the space between letters. */
function word(text, set, gap, x = 0, y = 0, s = 1) {
  let cursor = 0;
  let d = "";
  [...text].forEach((ch, index) => {
    const glyph = set[ch];
    if (index > 0) {
      const previous = text[index - 1];
      // V followed by A: the two diagonals run parallel, so the A tucks under the V.
      cursor += previous + ch === "VA" ? 50 + set.V.flat + gap : set[previous].w + gap * (PAIRS[previous + ch] ?? 1);
    }
    d += glyph.path ? glyph.path(x + cursor * s, y, s) : glyph.shapes.map((shape) => poly(move(shape, x + cursor * s, y, s))).join("");
  });
  return { d, width: (cursor + set[text[text.length - 1]].w) * s };
}

/* ------------------------------------------------------------------ */
/* The three emblems, each drawn inside a 120 × 120 box                 */
/* ------------------------------------------------------------------ */

// A. WING — one bold V whose arms open into two blades.
const wingLeft = [[0, 24], [45.4, 24], [60, 58.76], [60, 104], [32.28, 38]];
const WING = [
  { tone: "light", points: wingLeft },
  { tone: "mid", points: mirror(wingLeft) },
];

// B. DIAMOND — a chevron cradling a cut stone. Together they form one jewel shape.
const chevronLeft = [[18, 56], [30.92, 41.23], [60, 80], [60, 112]];
const stoneLeft = [[60, 8], [34.15, 37.54], [60, 72]];
const DIAMOND = [
  { tone: "light", points: chevronLeft },
  { tone: "mid", points: mirror(chevronLeft) },
  { tone: "bright", points: stoneLeft },
  { tone: "light", points: mirror(stoneLeft) },
];

// C. PIXEL — a sharp V whose right arm breaks into rising pixels.
const PIXEL = [
  { tone: "light", points: [[23.04, 18], [40.04, 10.86], [60, 58.38], [72.4, 28.86], [89.4, 36], [60, 106]] },
  { tone: "light", points: [[92.34, 29], [99.48, 12], [82.48, 4.86], [75.34, 21.86]] },
  { tone: "mid", points: [[89.38, -0.86], [93.31, -10.21], [102.66, -6.28], [98.73, 3.07]] },
];

const bounds = (pieces) => {
  const xs = pieces.flatMap((piece) => piece.points.map((p) => p[0]));
  const ys = pieces.flatMap((piece) => piece.points.map((p) => p[1]));
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
};

/** Scales and places an emblem inside a rectangle. `align` is "center" or "left". */
function fit(pieces, rect, align = "center") {
  const b = bounds(pieces);
  const s = Math.min(rect.w / b.w, rect.h / b.h);
  const dx = rect.x + (align === "left" ? 0 : (rect.w - b.w * s) / 2) - b.x * s;
  const dy = rect.y + (rect.h - b.h * s) / 2 - b.y * s;
  return pieces.map((piece) => ({ ...piece, points: move(piece.points, dx, dy, s) }));
}

/* ------------------------------------------------------------------ */
/* Finishes                                                            */
/* ------------------------------------------------------------------ */

const stops = (list) => list.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join("");
const vertical = (id, list, extra = "") => `\n    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"${extra}>${stops(list)}</linearGradient>`;

const FINISHES = {
  // Polished chrome: bright, with a dark horizon line.
  chrome: {
    defs: (id, y1, y2) =>
      vertical(`${id}-bright`, [[0, "#ffffff"], [1, "#cfd2d7"]]) +
      vertical(`${id}-light`, [[0, "#ffffff"], [0.46, "#aeb1b8"], [0.5, "#55575e"], [0.56, "#dcdee2"], [1, "#8f9299"]]) +
      vertical(`${id}-mid`, [[0, "#c7c9ce"], [0.46, "#7c7e85"], [0.5, "#2b2b30"], [0.56, "#a4a7ad"], [1, "#5d6067"]]) +
      `\n    <linearGradient id="${id}-word" gradientUnits="userSpaceOnUse" x1="0" y1="${n(y1)}" x2="0" y2="${n(y2)}">${stops([[0, "#ffffff"], [0.46, "#b4b7bd"], [0.5, "#5d6067"], [0.56, "#e2e3e6"], [1, "#9da0a7"]])}</linearGradient>`,
    fill: (tone, id) => `url(#${id}-${tone})`,
    word: (id) => `url(#${id}-word)`,
    descriptor: "#b4b7bd",
  },
  // Warm platinum: soft satin, no hard reflections.
  platinum: {
    defs: (id, y1, y2) =>
      vertical(`${id}-bright`, [[0, "#fdfbf7"], [1, "#ddd6c8"]]) +
      vertical(`${id}-light`, [[0, "#efe9de"], [1, "#b9b1a2"]]) +
      vertical(`${id}-mid`, [[0, "#cfc7b8"], [1, "#8f8778"]]) +
      `\n    <linearGradient id="${id}-word" gradientUnits="userSpaceOnUse" x1="0" y1="${n(y1)}" x2="0" y2="${n(y2)}">${stops([[0, "#f6f1e8"], [1, "#b9b1a2"]])}</linearGradient>`,
    fill: (tone, id) => `url(#${id}-${tone})`,
    word: (id) => `url(#${id}-word)`,
    descriptor: "#b9b1a2",
  },
  // Flat white: no gradient at all.
  white: {
    defs: () => "",
    fill: (tone) => (tone === "mid" ? "#9c9ea5" : "#f5f5f6"),
    word: () => "#f5f5f6",
    descriptor: "#f5f5f6",
  },
  // One-color black, for light backgrounds.
  black: { defs: () => "", fill: () => "#050506", word: () => "#050506", descriptor: "#050506" },
};

/* ------------------------------------------------------------------ */
/* Options                                                             */
/* ------------------------------------------------------------------ */

const OPTIONS = [
  { id: "a", emblem: WING, finish: "chrome", type: { vantlix: 19, digital: 8, gap: 13, digitalGap: 26, between: 58, slant: 12 } },
  { id: "b", emblem: DIAMOND, finish: "platinum", type: { vantlix: 9, digital: 5.5, gap: 34, digitalGap: 34, between: 74, slant: 0 } },
  { id: "c", emblem: PIXEL, finish: "white", type: { vantlix: 13, digital: 13, gap: 18, digitalGap: 18, between: 34, slant: 0, divider: true } },
];

const svg = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" role="img" aria-label="${NAME}">
  <title>${NAME}</title>${defs ? `\n  <defs>${defs}\n  </defs>` : ""}${body}
</svg>
`;

const drawEmblem = (pieces, finish, id) => pieces.map((piece) => `\n  <path d="${poly(piece.points)}" fill="${finish.fill(piece.tone, id)}"/>`).join("");

/** VANTLIX DIGITAL on one line, 100 units tall. Returns the markup and its width. */
function words(type, finish, id) {
  const first = word("VANTLIX", glyphs(type.vantlix), type.gap);
  let cursor = first.width + type.between;
  let divider = "";
  if (type.divider) {
    divider = `<path d="${poly([[cursor, -8], [cursor + 3, -8], [cursor + 3, 108], [cursor, 108]])}" fill="${finish.descriptor}" opacity="0.55"/>`;
    cursor += 3 + type.between;
  }
  const second = word("DIGITAL", glyphs(type.digital), type.digitalGap, cursor);
  // A forward slant moves the baseline left, so the group is pushed right by the same amount.
  const lean = type.slant ? Math.tan((type.slant * Math.PI) / 180) * 100 : 0;
  const markup = (x, y) =>
    `\n  <g transform="translate(${n(x + lean)} ${n(y)})${type.slant ? ` skewX(${-type.slant})` : ""}">` +
    `<path fill-rule="evenodd" fill="${finish.word(id)}" d="${first.d}"/>${divider}` +
    `<path fill-rule="evenodd" fill="${finish.descriptor}" d="${second.d}"/></g>`;
  return { markup, width: cursor + second.width + lean };
}

const files = {};

for (const option of OPTIONS) {
  for (const [suffix, finishName] of [["", option.finish], ["-black", "black"]]) {
    const finish = FINISHES[finishName];
    const id = option.id + (suffix ? "k" : "");

    // Emblem alone, in a square.
    files[`option-${option.id}-emblem${suffix}.svg`] = svg(120, 120, drawEmblem(fit(option.emblem, { x: 8, y: 8, w: 104, h: 104 }), finish, id), finish.defs(id, 0, 100));

    // Horizontal logo.
    {
      const H = 150;
      const mark = fit(option.emblem, { x: 0, y: 0, w: 9999, h: H }, "left");
      const text = words(option.type, finish, id);
      const textX = bounds(mark).w + 60;
      files[`option-${option.id}-logo-horizontal${suffix}.svg`] = svg(textX + text.width, H, drawEmblem(mark, finish, id) + text.markup(textX, 25), finish.defs(id, 0, 100));
    }

    // Stacked logo: emblem above the name.
    if (!suffix) {
      const text = words(option.type, finish, id);
      const scale = 0.5;
      const width = Math.max(text.width * scale, 320);
      const mark = fit(option.emblem, { x: 0, y: 0, w: width, h: 180 });
      files[`option-${option.id}-logo-stacked.svg`] = svg(
        width,
        180 + 56 + 100 * scale,
        drawEmblem(mark, finish, id) +
          `\n  <g transform="translate(${n((width - text.width * scale) / 2)} 236) scale(${scale})">${text.markup(0, 0)}\n  </g>`,
        finish.defs(id, 0, 100),
      );
    }
  }
}

for (const [name, contents] of Object.entries(files)) writeFileSync(join(OUT, name), contents, "utf8");
console.log(`wrote ${Object.keys(files).length} option files to public/brand/options/`);
