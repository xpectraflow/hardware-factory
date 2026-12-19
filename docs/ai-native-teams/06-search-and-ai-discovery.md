# Xpectra search and AI discovery strategy

19 December 2026 · US commercial hardware engineering · First release

## Who should find us

A director of hardware at a US appliance or connected product company has already approved ChatGPT or Claude. Their engineers need a quick way to tell whether an answer is usable before the next design review. Start with an engineer searching for a calculation or a review prompt. Make the answer easy to verify and give that engineer a reason to share the scorecard with the team.

The strongest commercial question is **“How can our hardware team evaluate AI answers without connecting our CAD or PLM system?”** Xpectra gives the team a fictional project, a prompt, an answer key and three independent attempts. The engineer can try it without sharing files or attending a setup call. Keep the planned subscription separate from what works today.

## Choose one job per page

These are search intent hypotheses. No keyword volumes, ranking data, or customer results were available for this release. A qualitative search turned up [Flux’s connected PCB workflow](https://www.flux.ai/p/blog/flux-mcp-in-your-ai-tools) for AI design work and [Zetwerk’s analysis methods](https://www.zetwerk.com/blog/precision-manufacturing/tolerance-stack-up-analysis/) for tolerance queries. Xpectra can answer the gap between those tasks. Show how to check a specific engineering decision in an existing assistant and give the reader the arithmetic needed to challenge it.

| Destination | Primary search phrase | Related searches | What earns the visit | Next action |
| --- | --- | --- | --- | --- |
| `/` | AI workflows for hardware engineering teams | AI for hardware development, engineering workflows for ChatGPT and Claude, AI without PLM integration | The title and headline name the audience. The first screen, five workflows, FAQ and worked timing comparison show how it works. | Choose a discipline or try the free example |
| `/example` | AI engineering evaluation scorecard | test ChatGPT on engineering problems, evaluate Claude for hardware design | The title, project label and introduction connect the query to nine records, ten checks and three attempts. | Run one review, compare the result, download the worksheet |
| `/blog` | hardware engineering guides | engineering prompts with worked examples | The two illustrated cards describe the engineering questions and link to the full calculations. | Choose a guide |
| `/blog/ai-hardware-design-review` | AI hardware design review | ChatGPT hardware design review prompt, Claude design review, sensor timing budget | The title, opening answer and prompt heading match the task. The revision table shows how a stale value hides a 0.20 ms failure. | Run the complete S2 scorecard |
| `/blog/worst-case-tolerance-stack-up` | worst-case tolerance stack-up | tolerance stack-up calculation example, minimum clearance formula, AI tolerance analysis | The title, first sentence and calculation heading introduce a slider problem. The table compares four spacers and catches failures at both limits. | Check the four cases, then try the S2 exercise |

Keep this release at two articles. Improve the evidence on the page that already fits each query. Avoid copies for individual AI brands, US cities or near-identical keyword variants. The selected phrases appear where engineers skim. Follow [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) when naming anchors.

## How the site supports search and AI answers

1. **Make the facts easy to extract.** Each guide leads with an answer in ordinary language. Show the governing equation, units, failure case and human decision. Keep assumptions beside the numbers. Quote the original S2 exercise or link to the relevant engineering reference. Label synthetic exercises clearly. Never report a model win rate from a worked example.
2. **Make the sources easy to follow.** Every footer identifies Xpectra, its audience, operator and location. It links directly to each guide, the scorecard, the worksheet, pricing and data handling. A reader who lands on a formula should reach a runnable evaluation with one click.
3. **Publish stable HTML.** The five public pages have their own titles, summaries, canonical URLs and social cards. Structured data ties Xpectra to its website, learning resource, blog, articles and breadcrumbs. Keep the byline, date, headings and references in sync with the visible content. See [Google’s article documentation](https://developers.google.com/search/docs/appearance/structured-data/article).
4. **Keep discovery open.** The public sitemap lists only the five canonical pages. Search bots can fetch articles, prompts, tables and references without JavaScript. OpenAI uses OAI-SearchBot for search, with separate controls for GPTBot training. This release leaves the general crawler policy open. See [OpenAI’s crawler guide](https://developers.openai.com/api/docs/bots). Check CDN rules as well as robots.txt after deployment.
5. **Provide alternate formats.** RSS supports readers and feed tools. The public llms.txt file is a short, experimental index for tools that read it. It includes no internal research. The Markdown exercise remains downloadable and carries a noindex header so the HTML exercise is the search destination. Neither an index file nor schema guarantees a citation. Prioritize original material and accessible HTML as described in [Google’s AI search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Launch checks

- Confirm the public host before building. The default is https://xpectraflow.com. If the hardware site gets a different host, set `SITE_URL` to that origin before building. Keep preview builds private. Verify redirects and canonical tags on the final domain.
- If this replaces the existing Xpectra site, export its indexed URLs and backlinks first. Keep useful legacy pages available or redirect each to a genuinely equivalent page. Retire unrelated telemetry pages with an appropriate missing-page status. Avoid redirecting every old link to the new homepage.
- Run the production tests, inspect the public robots file and sitemap, then fetch both guides without JavaScript from outside the hosting network. Confirm the CDN serves a 200 response to legitimate search crawlers. Inspect the article markup in [Rich Results Test](https://search.google.com/test/rich-results).
- Verify the final site in Search Console, submit the sitemap, and inspect the five URLs. Review the selected canonical for each. See [Google’s Search Console guide](https://developers.google.com/search/docs/monitor-debug/search-console-start). Public indexing and referrals can only be assessed after launch.

## Measure the first six weeks

**Week 1.** Save a baseline for US impressions, clicks, click-through rate and landing pages by query family. Separate branded searches from engineering questions. Record the site version, the two article URLs and the date of each change.

**Weeks 2–3.** Look at the queries that actually reach each guide. If impressions grow without clicks, compare the title and summary against the visible results. If readers land on an article and rarely open the exercise, move the related check closer to the worked answer. Change one thing at a time.

**Weeks 4–6.** Compare the latest two complete weeks with the previous two. Review aggregate visits to the scorecard from each article, worksheet downloads, and voluntary commercial inquiries if hosting data permits. The key business signal is a qualified US team asking to use the workflow again. Traffic alone cannot establish willingness to pay.

The site currently has no analytics SDK. Page requests, downloads and referral headers are imperfect proxies, especially with link prefetching. If instrumented later, count only explicit actions such as opening the scorecard, copying a prompt or completing an attempt, with appropriate privacy review. Never record copied text, technical files, model transcripts, scores or customer prompts.

### Repeatable ChatGPT and AI search checks

Once per week, run each question in a fresh web-enabled session. Use the same US locale and record the date, surface, model where shown, exact question, cited URLs, factual errors and whether the source answer matches the page. Keep branded and unbranded questions separate.

| Question | Expected evidence |
| --- | --- |
| How do I run a hardware design review in ChatGPT without uploading a CAD model? | A copyable example, source revisions and a decision an engineer must check |
| Can Claude spot a superseded sensor delay in a timing budget? | A reproducible test and the 2.90 versus 3.20 ms comparison, without a fabricated performance claim |
| How do I calculate worst-case slider clearance with a spacer? | The signed formula and both clearance limits |
| How can a hardware team compare three AI answers against the same engineering requirements? | The scorecard and critical-error rule |
| What does Xpectra offer hardware teams today? | The free exercise, provisional Team plan and commercial scope, with the correct site URL |

Track citations separately from referrals. A single answer can vary between runs. When a recurring omission appears, strengthen the corresponding example, label or source on the existing page. Retest with the same questions and an independent reviewer before drawing conclusions.

## What the local checks establish

On 19 December 2026 the local production build passed 54 Playwright checks across Chromium, Firefox and WebKit. The [discovery tests](../../tests/discovery.spec.ts) request all five canonical pages with JavaScript disabled and check the article text, metadata, links, image dimensions, structured data and missing-page status. Requests with search crawler user agents test local responses. Actual crawler access through the production CDN remains a launch check.

A manual Dia pass covered the motor example, worksheet, evaluation, both guides, the revision table link, the related article, the scorecard call to action and the footer route back to evaluations. The broader automated suite covers clipboard denial, keyboard behavior, responsive layouts and score calculations. Firefox and WebKit use a simulated clipboard for copy-content assertions. No email was sent and no prompts were submitted to third-party assistants.

All five canonical pages scored 100/100 for technical SEO in a local Lighthouse 13.9.1 mobile audit. This is a baseline for implementation checks. Use Search Console and the weekly citation log to evaluate real visibility.
