# Hardware language for the landing page

19 December 2026. This copy pass follows the request to read hardware blogs, Substack publications and Quora before rewriting the landing page. It supplements the earlier product strategy and supersedes the headline recorded in [the first engineering-language pass](12-engineering-language.md).

## What was actually read

| Source set | Verified reading | Access and interpretation |
| --- | --- | --- |
| [Practitioner blogs](13a-hardware-practitioner-blogs.md) | 12 substantive posts from bunnie, Thea Flowers, SparkFun, Oxide and Golioth, plus one OpenBOM phase explainer | Complete article bodies retrieved through ordinary public HTTP. Linked code, images and recordings were not independently tested or inspected. The OpenBOM article is vendor guidance, not a firsthand build account. |
| [Hardware newsletters](13b-hardware-newsletters.md) | 12 complete public articles from five publications | Public article bodies retrieved and inspected. WattFactory and its author's Building Hardware interview overlap; they are not independent corroboration. Ather describes its own engineering implementation. |
| [Engineering questions](13c-hardware-questions.md) | Six Electrical Engineering Stack Exchange questions and their ten answers | Complete question/answer bodies obtained through the official public API. Comments and linked images were not inspected. These are discussion records, not full web-page reads. |
| Quora | Zero verified discussions | Search tools returned no inspectable text. Direct requests to the homepage and Hardware Engineering topic returned HTTP 403. No Quora wording or answer content is used as evidence. |

Total: **25 article bodies and six question threads**, with the distinctions above. This is a deliberately varied sample, not an exhaustive survey or a count of independent companies. The article catalogs include authors, dates, direct links and per-source limitations. Temporary full-text audit files remain outside the repository; these notes contain short paraphrases and original editorial synthesis.

The reading supports language choices and plausible engineering tasks. It does not establish US demand, purchase intent, customer outcomes or Xpectra capabilities. Some material is old; dated tool instructions, component recommendations and production quantities are not carried into the website. Private interview notes remain outside the public repository.

## The editorial decision

Lead with **AI for hardware development**. Explain the scope through recognizable work: board bring-up, component changes, test comparisons and validation reporting. Do not define the whole company as a report generator or decorate a generic promise with a list of engineering acronyms.

The useful structure is a task with concrete inputs and an inspectable output:

- A board will not start: record the symptom, supply conditions, board revision, firmware build and checks already performed. A proposed bring-up summary should preserve observations and unresolved checks; it cannot claim a proven cause.
- A component has changed: compare the supplied bill of materials, supplier notice, receiving lot and previous test. A proposed change review should identify the question about applicability and retesting; it cannot automatically qualify a substitute.
- Two runs disagree: identify the tested unit, fixture, calibration, test-code revision and conditions. A proposed comparison should show the calculation and missing records; a calibration match alone does not establish every aspect of comparability.
- A build review is approaching: organize test results, open issues and verification still required. The engineer assigns the next action and decides whether the evidence supports closure.

These are proposed applications of the reading. The website's three predefined examples demonstrate narrower decisions with explicit source records.

## Source-to-copy map

Source IDs refer to the linked catalogs above. Wording below is original copy, not a quotation or endorsement.

| Page change | Concrete language | Source basis |
| --- | --- | --- |
| Hero and scope | Board bring-up notes, BOM changes, test logs; debug summaries, change reviews and test reports | Blog S01, S04–S06, S10–S11; newsletter N08–N10 |
| Build-review section | Tested unit or lot, board revision, firmware build, test-script version, fixture and calibration | Blog S07–S11; newsletter N03, N09; question S2 |
| Change example | Supplier notice, part number, received lot and whether the old seating test applies | Blog S01; newsletter N11; question S2. The demo's specific facts come from its own cited records. |
| Test comparison and evaluation | Compare setups; keep the observed result distinct from the conclusion | Blog S08, S10; newsletter N03, N08–N09; questions S5–S6 |
| Planned bring-up work | Reproduction steps, expected and observed behavior, checks already completed | Blog S04–S05, S12; question S1 |
| Planned validation work | Requirement, setup, measurement, acceptance criterion and record to capture | Blog S02; newsletter N07; questions S4–S6 |
| Offer, FAQ and footer | Supplied engineering records and specific draft outputs | Editorial synthesis of the above; no source establishes a current Xpectra implementation. |

EVT, DVT and PVT were researched, but are not inserted as a keyword list. The page describes the question a build must answer. Phase names and gate criteria vary between organizations. Similarly, CAD, DAQ, Python, MATLAB and LabVIEW identify existing work the customer may keep; they are not integration claims.

## What the page can claim now

The current implementation has three interactive examples and nine predefined scenarios. A visitor can inspect records, change a scenario and download its expected report. The examples have no live model or project upload. The supplier-change case cites a public notice alongside fictional project records.

Bring-up assistance, supplied-file processing and team delivery remain planned. No customer counts, measured savings, autonomous diagnosis, instrument control, supported file formats, complete change-impact coverage or automatic engineering approvals are claimed. Earlier public software repositories remain evidence of prior work, not proof of the new product's performance.

The two existing engineering blog articles remain; this copy pass adds no new marketing posts. Homepage metadata, the company introduction, footer and `llms.txt` use the same scope and product-stage distinctions.

## Concise review interface and alumni terminology

The next copy pass applies the existing [engineer writing and video research](02-engineer-writing-and-video.md) to the landing page and `/review`. These are editorial paraphrases, not quotations or endorsements.

| Website wording | Existing research basis |
| --- | --- |
| Capture the configuration; hardware revision; firmware build | B1, B3 and P3: changes, tested configurations and approved baselines |
| Test evidence; retest scope; mechanical reviewer | B1–B3: applicability, review and distinct levels of verification |
| Issue disposition; applicable specification; quality reviewer | Y1 and the recurring-issue experiment; no provisional time-saving figure is used |
| Reproduction steps; verification test plans; acceptance criteria | B2 and W4, plus the practitioner source-to-copy map above |
| Prepare the handoff; next check; responsible role | Y3: concise decisions, blockers, owners and evidence |

The comparison card shows baseline and comparison readings with their calibration mappings. Missing calibration remains unknown; the predefined alternatives calculate 22 kPa and 44 kPa. The revised mapping stays visible alongside its delta. No waveform, pass/fail or physical diagnosis is invented.

The review page presents the finding, one next check and the responsible role. Full reasoning and source records remain available through separate disclosures and in unchanged Markdown downloads. Direct source links open the relevant disclosure. This reduces the initial reading burden while preserving inspectable evidence.
