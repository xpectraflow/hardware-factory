# Xpectra Hardware Factory

The site presents Xpectra, review drafts for hardware teams: ECOs, test-run comparisons and recurring-issue dispositions, for US civilian commercial teams. Visitors can inspect three worked examples, change supplied facts, copy an assistant prompt, export the draft and request a design-partner review. It uses Next.js App Router, TypeScript, Geist and CSS Modules.

## Run locally

```sh
npm ci
npm run dev
```

- [Homepage](src/app/page.tsx) shows the workflows, a downloadable sample draft, setup, the evaluation approach and the [early-access form](src/components/early-access.tsx).
- [Example reviews](src/app/review/page.tsx) at `/review` contain a test run comparison, an engineering change review and an issue disposition. Each has three scenarios, supporting records, a copyable assistant prompt and a Markdown export reflecting the selected state.
- [Evaluation method](src/app/evaluation/page.tsx) at `/evaluation` explains the cases, baselines, hard fails and publication requirements. It contains no completed model benchmark.
- [About Xpectra](src/app/about/page.tsx) at `/about` introduces the company and founder, the workflows in progress and data handling.
- [Privacy policy](src/app/privacy/page.tsx) and [website terms](src/app/terms/page.tsx) live at `/privacy` and `/terms`.
- [Engineering blog](src/app/blog/page.tsx) preserves two guides on AI design review and worst-case tolerance stack-up.
- [S2 exercise](src/app/example/page.tsx) at `/example` preserves the educational prompt, nine fictional records, answer key and three-attempt scorecard. Its [worksheet](src/app/example/s2-review.md/route.ts) is downloadable Markdown.

The examples are predefined expected outputs. The site has no model calls, project uploads, sign-in or checkout. Scenario choices and scores live in browser memory. Downloads are generated from supplied records. Assistant prompts include the selected records and never the expected finding. The early-access form builds an email on the visitor's device and opens Gmail, Outlook or the mail app; nothing is sent until the visitor sends it. Design-partner terms on the page: 2 business days, NDA first, no cost.

## Verify a production build

```sh
npm run lint
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e:all
```

Playwright starts the production build on loopback port 3817. Tests cover scenario changes, selected-state exports, assistant prompts, the early-access email request, the navigation progress bar, stable unrelated evidence, source links, mobile layout, keyboard controls, the retained scorecard and clipboard fallback. Discovery checks cover all public pages, server-rendered content, internal links, social cards, sitemap, RSS, robots, the public text index and real HTTP 404 responses.

## Search and publishing

Set `SITE_URL` to the public origin at build time. It defaults to `https://xpectraflow.com`. Use the same value when running tests. The [site configuration](src/lib/site.ts) controls canonical URLs and social metadata. Confirm domain ownership and legacy redirects before deployment.

The [post registry](src/lib/posts/index.ts) feeds guide cards, the footer, RSS and sitemap. Preserve the existing article URLs. Review, evaluation, company and legal pages are included in the sitemap, social-card routes and public text index.

## Maintain the examples

The [review data](src/lib/review-examples.ts) defines all nine scenarios and their Markdown reports. The [review component](src/components/review-preview.tsx) displays the same records. Preserve source applicability, unchanged findings and blank approval fields when editing a case. Calibration coefficients must apply to the identified sensor and run (CAL-A 10.0 kPa/V, revised CAL-B 10.5 kPa/V); a missing calibration must not produce a guessed pressure difference.

The S2 [source packet](src/lib/sources.ts) and [answer key](src/app/example/exercise.ts) belong to the retained educational exercise. Keep all illustrative examples distinct from measured model performance and customer outcomes.

The [research decision](docs/research/README.md), [product strategy](docs/research/08-product-strategy.md) and [website brief](docs/research/09-website-and-credibility.md) record the initial public-research direction. The [hardware-language reading and copy map](docs/research/13-hardware-language.md) guides the current website. Private interview records remain outside this repository. Compatibility, data-handling claims and paid availability require separate implementation and verification before publication.
