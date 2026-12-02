# Vantlix Digital — brand reference

The identity was created for this website and belongs to Vantlix Digital. This page records how it is built so it stays consistent in future work.

## The emblem: "the Vantage Cut"

A bold blade on the left and a fine V nested against it, separated by one precise hairline cut.

- The outer silhouette is a symmetric V.
- The weight contrast, heavy left stroke and fine right stroke, comes from classical high-contrast lettering.
- The cut is what makes it specific to Vantlix: one clean, deliberate incision. It stands for precision.

In silver the three faces are lit differently (bright blade, shaded inner stroke, lit outer stroke), which gives the mark its folded-metal depth. In one color it is simply two shapes.

## The wordmark

**VANTLIX** is custom-drawn: wide, geometric capitals built only from straight strokes. It is not a font.
**DIGITAL** is drawn lighter and more widely spaced, as a quiet descriptor.

Always spell it **VANTLIX DIGITAL** (or "Vantlix Digital" in running text). Never "Vantlix" plus another word, never abbreviated to "VD".

## Logo files (`public/brand/`)

| File | Use it for |
| --- | --- |
| `vantlix-logo-horizontal.svg` | The standard logo: emblem + VANTLIX DIGITAL on one line |
| `vantlix-logo-compact.svg` | Small spaces: emblem + VANTLIX |
| `vantlix-logo-stacked.svg` | Centered layouts, covers, presentations |
| `vantlix-emblem.svg` | The emblem alone, silver, transparent background |
| `vantlix-emblem-mono.svg` | The emblem in one flat color (white). Recolor freely for print, engraving, embroidery |
| `vantlix-wordmark.svg` | VANTLIX alone in one flat color |
| `vantlix-avatar.svg`, `vantlix-avatar-1024.png` | Social profile picture. The emblem sits inside the area a circular crop keeps |
| `vantlix-favicon.svg` | Browser tab icon. Bolder cut so it stays clear at 16 pixels |

SVG files are vector: they stay sharp at any size and can be opened in Figma, Illustrator, Inkscape or Affinity.

## Using the logo

- Keep clear space around the logo of at least the height of the letter V in the wordmark.
- Minimum sizes: horizontal logo 120 px wide on screen, emblem alone 16 px.
- The silver versions are made for dark backgrounds. On white or light backgrounds use the single-color files in black or charcoal.
- Do not stretch, rotate, outline, recolor individual parts, add shadows or place the silver logo on a busy photograph.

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

Use it sparingly: the emblem, the wordmark, one accent word per headline and the primary button. Everything else stays matte.

There is no accent color. Contrast comes from black against silver and from light against shadow.

## Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headlines and text | **Geist** | Light weight (300) for large headlines with tight spacing; regular (400) for text |
| Accent | **Instrument Serif Italic** | One word or phrase per headline, in metallic silver |
| Labels | **Geist Mono** | Small capitals with wide spacing for section numbers and field labels |

All three are open-licensed (SIL Open Font License) and free for commercial use.

## Motion

- Slow, eased movement. Things settle into place; nothing bounces.
- Light sweeps across metal occasionally, never constantly.
- Every animation has a still equivalent for visitors who prefer reduced motion.

## Voice

Confident, plain and specific. Short sentences. Say what will be done and what the client gets. No hype words, no invented statistics, no claims that cannot be shown.
