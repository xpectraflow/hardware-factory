# Xpectra reference-site design extraction

This package records the visual system and interaction patterns extracted from the existing Xpectra landing-page repository. It is a source-level analysis: the repository was cloned and its code and assets were read directly. No screenshots or visual capture were used.

## Source provenance

- Repository: https://github.com/xpectraflow/xpectra-website.git
- Inspected commit: `6c4d085e0f17e6c9027f47288ead8aa3e44cfd1c`
- Reference stack: Next.js 16, React 19, Tailwind CSS 4, Framer Motion, Three.js / React Three Fiber, Chart.js, Lucide, Radix/shadcn primitives.
- Scope: `app/`, `components/`, `lib/`, `public/`, global CSS, route structure, and package configuration.
- Constraint: use this repository for design language and interaction inspiration only. Do not carry its old telemetry positioning into the new AI Factory copy.

## Files in this package

- `01-visual-foundation.md` — aesthetic direction, colors, typography, geometry, surfaces, grids, shadows, and iconography.
- `02-components-and-objects.md` — complete reusable object and component inventory.
- `03-layout-pages-responsive.md` — page anatomy, spacing, desktop/mobile behavior, and composition patterns.
- `04-motion-and-interaction.md` — animation timings, hover behavior, carousels, live-data motion, and accessibility.
- `05-assets-and-media.md` — asset families, intended treatments, and source-file caveats.
- `06-adaptation-for-ai-factory.md` — what to preserve, reinterpret, or retire for the new XpectraFlow positioning.
- `design-tokens.json` — implementation-ready token summary derived from the source.

## One-sentence design summary

The reference site feels like a mission-control interface placed inside a restrained enterprise landing page: nearly monochrome, densely technical, softly luminous, highly rounded, and animated with live engineering signals instead of decorative AI effects.
