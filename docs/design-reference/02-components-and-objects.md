# Components and visual objects

## Global shell

### Fixed glass navigation

- 64px height, full width, fixed at the top.
- Very transparent background plus strong backdrop blur.
- Thin bottom border.
- Left: 28px logo and lowercase mono wordmark.
- Center: evenly spaced primary links and an animated dropdown.
- Right: GitHub icon plus compact white CTA.
- Mobile: menu icon opens a full-width dark sheet beneath the header; nested links use a collapsible group.

### Dropdown menu

- Approx. 350px wide.
- `#090A0F` surface, 16px radius, white/15 border, heavy black shadow.
- Rows combine icon tile, title, small description, and optional badge.
- Opens with a 150ms opacity/translate/scale animation.

### Site shell and ambient background

- Main content is offset by the 64px header.
- Desktop can mount the Three.js background after 1.5 seconds/idle.
- Mobile skips the 3D scene for performance.
- Foreground content remains in a separate z-layer.

## Homepage objects

### Split hero

- Two-column desktop composition: headline/CTAs on the left, media card on the right.
- Headline is large, tight, and direct.
- Supporting text is a three-line operational outcome statement.
- Three CTA levels: filled white primary, outlined secondary with play icon, faint tertiary external-link action.
- Page intro animates upward from blur and reduced scale.

### Video thumbnail card and modal

- Rounded image panel with dark bottom gradient.
- Central translucent circular play button.
- Bottom-left title and description.
- Hover scales image and play control.
- Click opens a portal modal over `black/80` with backdrop blur; Escape and close button are supported.

### Problem cascade panel

- Large rounded translucent panel with a faint red glow and red top accent line.
- Horizontal cause chain: neutral chips separated by arrows, ending in a red failure chip.
- Large problem headline on the left.
- Three stacked issue boxes on the right with muted red bullets.
- Desktop uses a vertical divider; mobile becomes a stacked composition with a horizontal divider.

### Industry carousel

- Outer rounded translucent card with hairline border.
- Horizontal tab rail for industry names; tab rail scrolls on small screens.
- Active tab has white underline and full-opacity text.
- Main split: industrial image on the left, copy and specs on the right.
- Images crossfade every seven seconds and may be manually selected.
- Image receives grayscale, screen blending, dark base, and four corner bracket marks.
- Content contains eyebrow, large title, bullet list, and a two-column technical-spec footer.

### Deployment marquee

- Full-width black ribbon with top/bottom border.
- Mono eyebrow: “Deploy anywhere.”
- Repeating cloud/on-device marks move continuously for 28 seconds per loop.
- Marquee pauses on hover.
- Inline SVG marks are deliberately small and low contrast.

### Pilot/contact card

- Dotted section background plus low-opacity blue center glow.
- Large glass card with top accent line and inner glow.
- Left: mono label, strong conversion headline, supporting line, and small proof chips.
- Center: vertical divider on desktop.
- Right: email input, white submit button, result state, direct email link.
- Anchor navigation scrolls to the card and focuses the email input after a short delay.

## Product-page objects

### Sticky section rail

- Sticky below the global header.
- Dark translucent surface with blur and bottom border.
- Horizontal pill navigation tracks the active section based on scroll position.
- Optional live-status item uses a pulsing emerald dot.

### Developer-tool/video frame

- 16:9 panel with 32px radius, dark `#0C0D10` surface, white/10 border, broad shadow.
- 40px title bar with three window dots, tool name, and right-side category badge.
- Interior can hold video, screenshot, code, dashboard, or simulated UI.
- Hover increases border contrast and can reveal a small media indicator.

### Format grid

- 3×3 matrix of format cards.
- Items enter in sequence, then change to emerald accepted state.
- Each card contains format name, extension, and small animated check badge.
- Footer looks like a CLI status line.

### Playback waveform

- Dark timeline module with timecode, speed, multi-bar waveform, circular play/pause control, and progress track.
- Live progress updates continuously.
- White is the primary data color; unused waveform area falls to white/15.

### Code notebook / playground

- Stacked dark code cells using mono typography and syntax-like color accents.
- Query input/output and small result/stat areas reinforce a real analysis workflow.
- Presented inside the standard tool frame.

### Statistics object

- Metric cards, bar/line visualizations, and performance/status values.
- Emerald represents validated or healthy output.
- Feature list also appears as compact check-mark pills.

### Real-time stream object

- Live stream status, throughput/latency values, animated plots, buffering state, and health indicators.
- Uses small structured rows rather than large decorative charts.

### GitHub/open-source pipeline object

- Repository/process presentation with branch, code, and pipeline status motifs.
- Uses familiar developer symbols and mono labels.

### Architecture diagram object

- Layered system blocks and directional flow suitable for ingestion, processing, storage, and client layers.
- Dark-on-dark hierarchy depends on border, spacing, and label contrast.

### Alternating feature sections

- Twelve-column desktop grid, usually 6/6.
- Copy and visual alternate left/right.
- Mobile always places explanatory copy before the visual.
- Copy begins with a two-ended mono status rail separated by a bottom rule.
- Supporting features are rendered as small two-column cards or compact pills.

## Solution and industry objects

### Solutions overview card

- Full-width, 12-column card with alternating media side.
- Icon tile and badge establish category.
- Copy includes title, mono tagline, body, two-column check list, and text CTA.
- Media is a rounded 16:9 image with dark gradient and a bottom live-status overlay.
- Hover raises border contrast and gently zooms the image.

### Industry detail hero

- Minimum 85vh.
- Full-bleed engineering image at low opacity, slight scale/blur, and stacked dark gradients.
- Centered 56–72px heading and wide supporting paragraph.
- Motion is a simple staged fade/translate entrance.

### Industry test-flow carousel

- Rotating test phases or use cases, generally every three seconds.
- Rich domain imagery and precise engineering captions.
- Supports pause/state handling and phase navigation.

### Flight HUD / mission-control mockup

- `#07090E` surface, cyan border/glow, mono type, 16px cyan dot grid.
- Header contains platform identity, node ID, and three mode tabs.
- HUD mode: three-column layout with flight parameters, artificial horizon/crosshair, and power/RF status.
- Telemetry mode: streaming MAVLink-style log rows.
- HIL mode: redundant controller status cards.
- Footer status rail shows standards qualification, ingest rate, and animated health state.
- Cyan means instrumentation/focus; emerald means healthy/locked; amber is used for horizon ground.

## Integrations objects

### Integration card

- 32px radius, translucent surface, blur, and white/10 border.
- Large icon tile at top left and mono badge at top right.
- Title, muted description, then either a framed screenshot or syntax-highlighted code block.
- Third-party marks begin grayscale and gain color on hover.
- Code block includes language label and copy button with temporary emerald success state.

### Inverted CTA panel

- Near-white large rounded panel on the dark page.
- Black typography and black pill CTA.
- Oversized, extremely faint “X” sits behind the content.

## Footer objects

### Link matrix

- Five-column desktop grid; brand spans two columns.
- Small uppercase mono group headings and muted text links.
- Social links use simple outline icons.

### Live telemetry chart

- Full-width streaming Chart.js plot with five traces: temperature, voltage, vibration, pressure, acceleration.
- 50ms update loop, minimal animation, mono legend and axis labels.
- Old history compresses toward the left; data is bounded for memory safety.

### Oversized outline wordmark

- “XPECTRA” spans the lower viewport in transparent fill with a white/10 stroke.
- Cropped below the fold/edge to create scale without adding color.

## Supporting objects

- Newsletter and pilot forms with inline success/error messages.
- Blog cards/list and long-form article layout.
- Team/profile cards with circular or rounded portraits.
- Privacy/terms sections with icon-led headings.
- Not-found state with responsive decorative iconography.
- Generic shadcn-style buttons, cards, inputs, textarea, avatars, carousels, and code blocks.
