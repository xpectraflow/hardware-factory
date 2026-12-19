# Xpectra Hardware Factory

The site presents AI workflow software being developed for US commercial hardware teams. Visitors can inspect two engineering examples, change supplied facts and export the resulting draft. It uses Next.js App Router, TypeScript, Geist and CSS Modules.

## Run locally

```sh
npm ci
npm run dev
```

- [Homepage](src/app/page.tsx) introduces the product, two workflow examples, the proposed delivery and evaluation approach, and current availability.
- [Example reviews](src/app/review/page.tsx) at `/review` contain an engineering change review and an issue disposition. Each has three scenarios, supporting records and a Markdown export reflecting the selected state.
- [Evaluation method](src/app/evaluation/page.tsx) at `/evaluation` explains the planned baselines, error categories, effort measurements and publication requirements. It contains no completed model benchmark.
- [About Xpectra](src/app/about/page.tsx) at `/about` links to earlier engineering software and describes the current examples and proposed data flow.
- [Engineering blog](src/app/blog/page.tsx) preserves two guides on AI design review and worst-case tolerance stack-up.
- [S2 exercise](src/app/example/page.tsx) at `/example` preserves the educational prompt, nine fictional records, answer key and three-attempt scorecard. Its [worksheet](src/app/example/s2-review.md/route.ts) is downloadable Markdown.

The examples are predefined expected outputs. The site has no model calls, project uploads, sign-in or checkout. Scenario choices and scores live in browser memory. Downloads are generated from supplied records. The team package is planned, with no price or purchase claim. Product-update links open an email draft without sending it.

## Verify a production build

```sh
npm run lint
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e:all
```

Playwright starts the production build on loopback port 3817. Tests cover scenario changes, selected-state exports, stable unrelated evidence, source links, mobile layout, keyboard controls, the retained scorecard and clipboard fallback. Discovery checks cover all public pages, server-rendered content, internal links, social cards, sitemap, RSS, robots, the public text index and real HTTP 404 responses.

## Search and publishing

Set `SITE_URL` to the public origin at build time. It defaults to `https://xpectraflow.com`. Use the same value when running tests. The [site configuration](src/lib/site.ts) controls canonical URLs and social metadata. Confirm domain ownership and legacy redirects before deployment.

The [post registry](src/lib/posts/index.ts) feeds guide cards, the footer, RSS and sitemap. Preserve the existing article URLs. New review, evaluation and company pages are included in the sitemap, social-card routes and public text index.

## Maintain the examples

The [review data](src/lib/review-examples.ts) defines all six scenarios and their Markdown reports. The [review component](src/components/review-preview.tsx) displays the same records. Preserve source applicability, unchanged findings and blank approval fields when editing a case.

The S2 [source packet](src/lib/sources.ts) and [answer key](src/app/example/exercise.ts) belong to the retained educational exercise. Keep all illustrative examples distinct from measured model performance and customer outcomes.

The [research decision](docs/research/README.md), [product strategy](docs/research/08-product-strategy.md) and [website brief](docs/research/09-website-and-credibility.md) document the current direction. Compatibility, data-handling claims and paid availability require separate implementation and verification before publication.
