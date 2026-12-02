# Vantlix Digital — brand guidelines

The identity was created for Vantlix Digital and belongs to it. This page records how it is built so it stays consistent in future work.

See every variation on one page by running the site and opening **`/brand`** (for example http://localhost:3000/brand).

## The name

The official name is **Vantlix Digital**. Always write it in full. In the logo it is set in capitals: VANTLIX DIGITAL.

Do not shorten it to "Vantlix", do not abbreviate it, and do not change the spelling.

## The emblem: "the Vantage Cut"

A bold blade on the left and a fine V nested against it, separated by one precise hairline cut.

- The outer silhouette is a symmetric V.
- The weight contrast, heavy left stroke and fine right stroke, comes from classical high-contrast lettering.
- The cut is what makes it specific to Vantlix Digital: one clean, deliberate incision. It stands for precision.

In metal the three faces are lit differently (bright blade, shaded inner stroke, lit outer stroke), which gives the mark its folded-steel depth. In one color it is simply two shapes.

Three weights were compared (fine, standard, bold). Standard is the logo. Bold is used only for the browser icon.

## The wordmark

**VANTLIX** is custom-drawn: wide, geometric capitals built only from straight strokes. **DIGITAL** is drawn lighter and more widely spaced. Neither uses a font, so the logo carries no font license and looks identical everywhere.

## Logo files

Everything is in `public/brand/`. File names follow one pattern:

```
vantlix-digital-<lockup>-<finish>.svg
```

| Lockup | Use it for |
| --- | --- |
| `logo-horizontal` | The standard logo: emblem + VANTLIX DIGITAL on one line. Website header, email signatures, documents |
| `logo-stacked` | Emblem above the name. Covers, social posts, promotional material |
| `emblem` | The emblem alone. Small spaces, watermarks, app icons |
| `wordmark` | VANTLIX DIGITAL on one line, no emblem |
| `wordmark-stacked` | VANTLIX above DIGITAL, no emblem |

| Finish | Background | Notes |
| --- | --- | --- |
| `silver` | Black and dark | **Primary.** Metallic silver gradient |
| `white` | Dark, or over photographs | One flat color. Also used as the shape for the 3D emblem and the oversized type on the site |
| `graphite` | White and light | Dark metal gradient |
| `black` | Light, and one-color print | One flat color |

Also in the folder:

| File | Purpose |
| --- | --- |
| `vantlix-digital-avatar.svg`, `vantlix-digital-avatar-1024.png` | Social profile picture, dark. The emblem sits inside the area a circular crop keeps |
| `vantlix-digital-avatar-light.svg`, `vantlix-digital-avatar-light-1024.png` | Social profile picture, light |
| `vantlix-digital-favicon.svg`, `favicon-48.png` | Browser tab icon. Bolder cut so it stays clear at 16 pixels |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Phone home-screen icons |
| `png/` | A transparent-background PNG of every logo, for places that do not accept SVG |
| `studies/` | The three weight studies of the emblem |

SVG files are vector: sharp at any size, and editable in Figma, Illustrator, Inkscape or Affinity.

**Editable source:** `scripts/generate-brand.mjs` draws every SVG from a few numbers. `npm run brand` rewrites the SVG files and `npm run brand:png` rewrites the PNG files.

## Where the website uses them

| Place | File |
| --- | --- |
| Header and footer | `vantlix-digital-logo-horizontal-silver.svg` |
| Page transition (loading curtain) | `vantlix-digital-logo-stacked-silver.svg` |
| Hero, before the 3D version loads | `vantlix-digital-emblem-silver.svg` |
| 3D hero emblem (its shape) | `vantlix-digital-emblem-white.svg` |
| Oversized type in the hero and footer | `vantlix-digital-wordmark-white.svg` (wide screens), `vantlix-digital-wordmark-stacked-white.svg` (phones) |
| Social sharing image | `vantlix-digital-logo-stacked-silver.svg` |
| Browser tab | `vantlix-digital-favicon.svg` |

## Using the logo

- **Clear space:** keep an area the height of the letter V in the wordmark free on every side.
- **Minimum size:** horizontal logo 120 pixels wide on screen (25 mm in print); emblem alone 16 pixels (5 mm).
- **Background:** silver and white on dark; graphite and black on light. If a background is busy, place the logo on a plain panel.
- **Do not** stretch, rotate, outline, add shadows or effects, recolor individual parts, rearrange the emblem and wordmark, or retype the name in a font.

## Color

| Name | Hex | Role |
| --- | --- | --- |
| Ink | `#050506` | Page background, deepest black |
| Carbon | `#0a0a0c` | Alternate section background |
| Charcoal | `#111113` | Cards and panels |
| Graphite | `#1a1a1d` | Raised surfaces |
| Steel | `#2b2b30` | Dividers on raised surfaces |
| Smoke | `#7c7e85` | Small secondary labels |
| Ash | `#9c9ea5` | Body text on dark |
| Silver | `#c7c9ce` | Icons, metallic mid-tone |
| Platinum | `#e6e7ea` | Primary text on dark |
| Snow | `#f5f5f6` | Headlines, highest emphasis |

**Metallic silver** is a gradient, not a flat color. On the website it is the `--metal` variable in `src/app/globals.css`:

```
#ffffff → #eceef0 → #b9bcc2 → #8f9299 → #d5d7db → #a4a7ad   (top to bottom)
```

Use it sparingly: the logo, one accent word per headline and the primary button. Everything else stays matte.

There is no accent color. Contrast comes from black against silver and from light against shadow. The four theme examples in the store use their own palettes on purpose: they show customers' possible websites, not the Vantlix Digital brand.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headlines and text | **Geist** | Light (300) for large headlines with tight spacing; regular (400) for text |
| Accent | **Instrument Serif Italic** | One word or phrase per headline, in metallic silver |
| Labels | **Geist Mono** | Small capitals with wide spacing for section numbers and field labels |

All three are open-licensed (SIL Open Font License) and free for commercial use.

## Motion

- Slow, eased movement. Things settle into place; nothing bounces.
- Light sweeps across metal occasionally, never constantly.
- Every animation has a still equivalent for visitors who prefer reduced motion.

## Voice

Confident, plain and specific. Short sentences. Say what will be done and what the client gets. No hype words, no invented statistics, no claims that cannot be shown.

## Notes

- No trademark search or registration has been done for the name or the emblem. If the brand matters commercially, have a professional check it where you trade.
- The Instagram handle supplied is `@vantix.digitals`, which is spelled differently from "Vantlix". It is shown exactly as supplied. If it was a typing slip, correct it in `src/content/site.ts`.
