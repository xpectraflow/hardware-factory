# Motion and interaction

## Motion principles

- Motion explains system state or adds physical depth.
- Most entrances are short and restrained.
- Continuous animations are slow unless representing live telemetry.
- Hover movement stays between 1.02× and 1.10×.
- The source uses `motion-safe` / `motion-reduce` on core hero animations; retain and expand this accessibility behavior.

## Exact recurring timings

| Pattern | Timing | Behavior |
| --- | --- | --- |
| Hero intro | 1s | Opacity 0→1, Y 64→0, scale .98→1, blur 12→0 |
| Hero card | standard keyframe | Opacity 0→1, Y 32→0, scale .95→1 |
| Orbit glyph | 8.5s linear infinite | Dashed circle rotates and advances dash offset |
| Grid glyph | 5.4s ease infinite | Rotates between -2° and 2° |
| Pulse glyph | 6s ease infinite | Stroke dash reveal |
| Glow float | continuous | Opacity .45→.9 and Y 0→-8px |
| Drift | continuous | Y 0→-12px with -3°→3° rotation |
| Theme transition | 700ms | Surface/background transition |
| Dropdown | 150ms | Fade, Y 8→0, scale .98→1 |
| Standard reveal | 500–800ms | Fade and Y 20–30px |
| Industry carousel | 7s | Automatic slide advance |
| Detail carousel | 3s | Automatic test-phase/slide advance |
| Deployment marquee | 28s linear infinite | Repeated horizontal strip; pause on hover |
| Image hover | 300–500ms | Scale to 1.05 |
| CTA hover | 200–300ms | Scale to 1.02–1.05, border/glow increase |
| Footer chart | 50ms tick | Live data update with chart animation disabled |
| HUD values | 1.2s | Small randomized live-value updates |

## Interaction patterns

### Navigation

- Dropdown opens on hover and click.
- Chevron rotates 180°.
- Mobile nested navigation expands inline.
- Current/active state is signaled by opacity, fill, or an underline rather than bright color.

### Carousels and tabs

- Tabs always remain visible when possible.
- Manual selection restarts the auto-advance timer.
- Images crossfade rather than slide laterally.
- Dense tab rails are horizontally scrollable on mobile.

### Media

- Video thumbnails are keyboard focusable.
- Enter opens the video.
- Escape and backdrop click close the modal.
- Modal prevents background scrolling.

### Forms

- CTA anchor scrolls smoothly to the pilot form.
- Email field receives focus after scroll settles.
- Submit button changes label while sending.
- Success uses emerald; failure uses red.

### Technical widgets

- Sequential checks communicate ingest/validation progress.
- Streaming numbers move slightly to feel live but remain readable.
- Status dots pulse or ping only when representing an active process.
- Copy buttons briefly change to a green check.
- Tool-frame hover reveals secondary affordances.

## Recommendations for the new site

- Reuse the entrance and hover timings.
- Replace telemetry-specific live motion with model routing, eval checks, orchestration traces, dependency graphs, and fallback events.
- Keep continuous motion below the reading layer; users must be able to stop, pause, or ignore it.
- Add `prefers-reduced-motion` handling to marquees, auto-advancing tabs, charts, and any future orchestration animation.
- Do not animate every border or background. Motion should be concentrated in hero proof, interactive architecture, and status objects.
