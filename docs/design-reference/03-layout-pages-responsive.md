# Layout, page anatomy, and responsive behavior

## Container system

- Primary site width: `max-w-7xl` (80rem) with `px-6` and larger desktop padding where needed.
- Focused hero/copy width: `max-w-5xl`, `max-w-4xl`, or `max-w-3xl`.
- Global horizontal padding progresses roughly `24px → 40px → 64px → 96px` at larger breakpoints.
- Main section vertical padding ranges from 64px to 128px.
- Long product pages use 64px spacing on smaller screens and up to 128px between major modules on desktop.

## Grid system

- Most product composition uses Tailwind's 12-column grid.
- Standard split: 6/6.
- Solutions cards: text 7 columns, media 5 columns.
- Hero: custom fractional split around 1.2fr / 0.9fr.
- Card grids progress 1 → 2 → 3 columns.
- Footer progresses 1 → 2 → 5 columns, with the brand taking two columns.

## Homepage sequence

1. Fixed navigation.
2. Full-height split hero.
3. Problem cascade inside the hero flow.
4. Platform/industry label and interactive industry carousel.
5. Full-width deployment marquee.
6. Pilot/contact conversion section.
7. Multi-column footer.
8. Live chart and oversized outlined XPECTRA wordmark.

## Product-page sequence

1. Centered product hero on dotted background.
2. Sticky section navigation.
3. Alternating visual/copy modules for formats, playback, playground, statistics, real-time, client engine, and open-source/architecture concerns.
4. Bottom conversion panel.
5. Global footer.

## Solutions sequence

1. Eyebrow pill, centered headline, supporting text, dual CTA.
2. Stack of large alternating solution cards.
3. Custom-hardware CTA banner.
4. Global footer.

## Industry-detail sequence

1. Cinematic industry hero.
2. Test/validation workflow modules and rotating phase content.
3. Technical mockups, standards/status objects, feature cards, and proof content.
4. Pilot/contact conversion.
5. Global footer.

## Responsive rules from the source

### Under 768px

- Do not mount the Three.js background.
- Replace center navigation with menu button and full-width mobile sheet.
- Stack hero columns and CTA buttons; buttons become full-width.
- Collapse all 12-column layouts to a single column.
- Keep copy before imagery even if desktop alternates sides.
- Turn vertical dividers into horizontal dividers.
- Let tab rails scroll horizontally and add an edge fade to indicate overflow.
- Reduce hero headings to about 36–48px.
- Reduce section padding and large card padding.
- Hide or simplify dense footer elements; copyright has a dedicated mobile placement.
- Large HUD-style objects may require an intentionally simplified mobile variant because the original 12-column internal HUD is desktop-dense.

### Tablet

- Two-column card grids become viable.
- Hero remains flexible; media may sit beneath copy depending on available width.
- Global navigation switches to desktop at the `md` breakpoint.

### Desktop

- Activate 3D ambience.
- Use 6/6, 7/5, or custom split grids.
- Allow alternating media placement.
- Show full footer link matrix and copyright over the chart area.
- Preserve large section spacing and cinematic image heights.

## Composition rules to reuse

- Put a narrow technical label immediately before a large human-readable headline.
- Pair every abstract claim with a concrete UI object, status, trace, unit, or engineering artifact.
- Keep one dominant visual per section.
- Use borders and spacing, not multiple background colors, to separate nested information.
- Alternate macro composition while keeping micro-components consistent.
- For dense technical content, divide the card into header, working area, and status/footer rail.
- Use split layouts for explanation; use full-width cards for orchestration, multi-system flows, and high-level summaries.
