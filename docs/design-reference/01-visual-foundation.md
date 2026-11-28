# Visual foundation

## Design character

The site combines five ideas:

1. **Industrial precision** — dark surfaces, thin borders, tight technical labels, real units, status indicators, and engineering imagery.
2. **Mission control** — terminal-like UI, data traces, charts, artificial-horizon/HUD objects, event markers, status rails, and real-time values.
3. **Enterprise restraint** — large whitespace, centered max-width containers, minimal chroma, clear CTA hierarchy, and low-noise cards.
4. **Soft glass** — translucent white fills over black, backdrop blur, radial glows, and hairline borders.
5. **Physical depth** — subtle 3D background movement, layered imagery, inner glows, and foreground panels floating above a very dark canvas.

The overall tone is serious and technical. Color is used as instrumentation, not decoration.

## Core palette

### Structural neutrals

| Role | Source value | Usage |
| --- | --- | --- |
| Absolute canvas | `#020202` / OKLCH `0.145 0 0` | Global dark theme equivalent and deepest background |
| Primary section canvas | `#040404` | Homepage hero, deployment ribbon, pilot section |
| Secondary page canvas | `#050505` | Product and solutions pages |
| Cool black | `#050608` | Image-overlay gradients and detail-page atmosphere |
| Elevated navigation/popup | `#090A0F` | Dropdowns, mobile navigation |
| Dark object surface | `#0A0A0A` | Technical widgets and format grid |
| Card/tool surface | `#0C0D10` | Feature cards and developer-tool mockups |
| HUD surface | `#07090E` | Cyan flight/telemetry interfaces |
| Deep technical blue-black | `#080C18`, `#0A101F` | Specialized data panels |
| Primary text | `#F5F5F5` to white | Headlines, controls, selected states |
| Secondary text | white at 60–70% | Body copy and descriptions |
| Tertiary text | white at 30–50% | Labels, metadata, inactive navigation |
| Hairline border | white at 5–15% | All containers and dividers |
| Soft surface | white at 3–6% | Cards, chips, inputs, dropdown rows |

### Brand and semantic accents

| Accent | Source value | Meaning in the reference |
| --- | --- | --- |
| Emerald | OKLCH `0.696 0.17 162.48`; Tailwind emerald 400/500 | Healthy, accepted, active, indexed, successful, zero-loss |
| Red | OKLCH `0.637 0.237 25.331`; red 400/500 | Broken pipeline, risk, error, problem framing |
| Cyan | `#06B6D4` and cyan 300–500 | Flight HUD, telemetry focus, interactive instrumentation |
| Blue | OKLCH `0.588 0.158 241.966`; `#4285F4`, `#0078D4` | Cloud/platform accents and subtle center glow |
| Orange | OKLCH `0.712 0.194 47.104`; `#FF9900` | AWS mark and brand/system accent |
| Yellow | `rgba(234,179,8,.8)` | Pressure trace in the footer chart |
| Purple | `rgba(168,85,247,.8)` | Acceleration trace in the footer chart |

### Logo colors

The supplied logo is multicolor against a near-black base:

- Base: `#0E0D11`
- Blue: `#386CCE`
- Indigo: `#3A4692`
- Cyan: `#6FD4EE`
- Mint: `#9DD2A9`
- Magenta: `#B83665`
- Coral: `#F66D6E`
- Amber: `#FCBA5C`

The site itself rarely repeats all logo colors. Most of the UI remains monochrome so the logo can retain its identity without making the page feel colorful.

## Opacity hierarchy

The design uses alpha more often than separate gray values:

- `white/90–100`: headings, active tabs, primary numbers.
- `white/70–80`: prominent body copy, icon strokes, selected metadata.
- `white/50–60`: normal supporting copy.
- `white/30–40`: labels, tertiary navigation, metadata.
- `white/20`: separators, inactive trace labels, decorative marks.
- `white/10–15`: borders, hover fills, input outlines.
- `white/3–6`: card and chip backgrounds.

This hierarchy is central to the aesthetic. Avoid replacing it with many unrelated gray hex values.

## Typography

### Families

- Primary sans: **Geist Sans**, loaded through `next/font/google`.
- Technical mono: **Geist Mono**, used for metrics, labels, code, status, chips, tabs, and system text.
- Editorial display: the product page uses Tailwind's `font-serif` for some large section headings, which resolves to the configured/default serif stack rather than a separately loaded brand face.

### Scale and behavior

- Global navigation: `17px`, medium weight.
- Mono eyebrow/label: `9–12px`, uppercase, tracking from `0.15em` to `0.45em`.
- Card heading: `20–32px`, bold or semibold.
- Section heading: `32–48px`; occasionally serif and normal weight.
- Hero heading: responsive `36px → 60/72px`, line height about `1.05–1.15`, tight tracking.
- Hero body: `16px → 24px`, low-contrast white.
- Technical values: `11–16px`, often mono, with uppercase units.

Use wide tracking only for short technical labels. Long prose remains normal tracking and generous line height.

## Geometry

- Base radius token: `0.625rem` (10px).
- Inputs/buttons: 10–12px or full pills.
- Small cards/chips: 12–16px.
- Main cards: 24px (`rounded-3xl`).
- Tool/video frames: 32px (`rounded-[2rem]`).
- Large CTA panel: 48px (`rounded-[3rem]`).
- Primary CTAs frequently use `rounded-full`.

The contrast between pill controls and large soft rectangles is a recurring signature.

## Borders and shadows

- Default border: `1px solid rgba(255,255,255,.08–.12)`.
- Hover border: white at 20–30%.
- Accent borders: semantic color at roughly 20–40% alpha.
- Most shadows are very dark and broad (`shadow-2xl`); dropdown uses approximately `0 25px 60px rgba(0,0,0,.95)`.
- Glows are quiet: white, blue, red, green, or cyan at 4–15% alpha with large blur radii.
- Avoid bright neon bloom. Even the HUD uses cyan sparingly against a dark surface.

## Background language

Four background devices repeat throughout the site:

1. **Dotted grid:** one-pixel radial dots on a 12px, 16px, 20px, or 24px grid.
2. **Radial atmosphere:** large elliptical white/gray glows near the top or center.
3. **Translucent layers:** `white/[.03–.06]` cards over black.
4. **Three.js depth:** a nearly black animated plane and a rotating/distorted metallic icosahedron, mounted only on desktop after an idle delay.

The dotted grid provides technical structure. The 3D object should remain background ambience, never the main story.

## Imagery treatment

- Engineering photography uses `object-cover`, often grayscale or reduced opacity.
- Hero/detail backgrounds receive dark gradient overlays and sometimes slight blur/scale.
- Carousel images use grayscale plus `mix-blend-screen`, around 80% opacity.
- UI screenshots sit in framed dark tool windows or rounded media panels.
- Corner brackets, status bars, and captions make imagery feel like instrumentation rather than marketing photography.

## Iconography

- Lucide outline icons are the default.
- Icons are normally 14–24px with 1.5–2px strokes.
- Icon holders are rounded squares with `white/5` background and `white/10` border.
- Inline SVGs are used for cloud brands, play arrows, crosshairs, and small schematic marks.
- Avoid filled illustration sets; the aesthetic depends on thin, functional symbols.
