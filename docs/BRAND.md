# Vantix Digital — brand guidelines

The identity was created for Vantix Digital and belongs to it. This page records how it is built so it stays consistent in future work.

See every variation on one page by running the site and opening **`/brand`** (for example http://localhost:3000/brand).

## The name

The official name is **Vantix Digital**. Always write it in full. In the logo it is set in capitals: VANTIX DIGITAL.

Do not shorten it to "Vantix", do not abbreviate it, and do not change the spelling.

## The emblem: "the Wing"

One solid V whose arms open into two blades.

- It is a single shape, so it reads from a distance and survives at the size of a browser tab.
- The flat top edge and sharp wing tips give it the stance of a badge: confident and precise.
- In chrome, a dark horizon line runs across it, the way polished metal reflects a room.

The owner chose it on 1 December 2026 from three directions (Wing, Diamond, Pixel). It replaced an earlier emblem called "the Vantage Cut".

## The wordmark

**VANTIX** is custom-drawn in heavy capitals built from straight strokes. **DIGITAL** is drawn lighter and more widely spaced. Both lean forward by 12 degrees. Neither uses a font, so the logo carries no font license and looks identical everywhere.
## Logo files

Everything is in `public/brand/`. File names follow one pattern:

```
vantix-digital-<lockup>-<finish>.svg
```

| Lockup | Use it for |
| --- | --- |
| `logo-horizontal` | The standard logo: emblem + VANTIX DIGITAL on one line. Website header, email signatures, documents |
| `logo-stacked` | Emblem above the name. Covers, social posts, promotional material |
| `emblem` | The emblem alone. Small spaces, watermarks, app icons |
| `wordmark` | VANTIX DIGITAL on one line, no emblem |
| `wordmark-stacked` | VANTIX above DIGITAL, no emblem |

| Finish | Background | Notes |
| --- | --- | --- |
| `silver` | Black and dark | **Primary.** Polished chrome: a silver gradient with a dark horizon line |
| `white` | Dark, or over photographs | One flat color. Also used as the shape for the 3D emblem and the oversized type on the site |
| `graphite` | White and light | Dark chrome |
| `black` | Light, and one-color print | One flat color |

Also in the folder:

| File | Purpose |
| --- | --- |
| `vantix-digital-avatar.svg`, `vantix-digital-avatar-1024.png` | Social profile picture, dark. The emblem sits inside the area a circular crop keeps |
| `vantix-digital-avatar-light.svg`, `vantix-digital-avatar-light-1024.png` | Social profile picture, light |
| `vantix-digital-favicon.svg`, `favicon-48.png` | Browser tab icon. Drawn heavier so it stays clear at 16 pixels |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Phone home-screen icons |
| `png/` | A transparent-background PNG of every logo, for places that do not accept SVG |

SVG files are vector: sharp at any size, and editable in Figma, Illustrator, Inkscape or Affinity.

**Editable source:** `scripts/generate-brand.mjs` draws every SVG from a few numbers. `npm run brand` rewrites the SVG files and `npm run brand:png` rewrites the PNG files.

## Where the website uses them

| Place | File |
| --- | --- |
| Header and footer | `vantix-digital-logo-horizontal-silver.svg` |
| Page transition (loading curtain) | `vantix-digital-logo-stacked-silver.svg` |
| Hero, before the 3D version loads | `vantix-digital-emblem-silver.svg` |
| 3D hero emblem (its shape) | `vantix-digital-emblem-white.svg` |
| Oversized type in the hero and footer | `vantix-digital-wordmark-white.svg` (wide screens), `vantix-digital-wordmark-stacked-white.svg` (phones) |
| Social sharing image | `vantix-digital-logo-stacked-silver.svg` |
| Browser tab | `vantix-digital-favicon.svg` |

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

Use it sparingly: one accent word per headline and the primary button. Everything else stays matte.

**Polished chrome** is the logo's own finish, also used for the oversized name on the site:

```n#ffffff → #b4b7bd → #5d6067 (the horizon line, at the middle) → #e2e3e6 → #9da0a7   (top to bottom)
```

There is no accent color. Contrast comes from black against silver and from light against shadow. The four theme examples in the store use their own palettes on purpose: they show customers' possible websites, not the Vantix Digital brand.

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

- No trademark search or registration has been done for the name or the emblem. Winged V shapes are a common motif, so a check matters more for this emblem than for most. If the brand matters commercially, have a professional check it where you trade.
- The official name was confirmed as "Vantix Digital" on 1 December 2026. An earlier spelling with an "l" was a typing slip and has been removed everywhere, including the logo files.
- The Instagram handle is `@vantix.digitals` (with an "s"), shown exactly as supplied. It is set in `src/content/site.ts`.
