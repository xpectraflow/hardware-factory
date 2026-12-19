# US strategy for the Hardware Factory pivot

> **Historical research.** The integration and pilot proposal has been retired. See the [current strategy for AI-native hardware teams](../ai-native-teams/README.md).

**Founder decision · 19 December 2026 · Internal use**

**Start by helping US commercial robotics teams verify fixes before release.** Sell one implementation to a test lead who spends hours reconciling bench results, device builds and Jira issues. Return a source-linked record showing which retest supports the fix, which runs cannot be used and what evidence is missing. Keep the final decision with the engineer.

[Read the Word briefing](US-hardware-strategy.docx) · [Xpectra and all 15 repositories](01-xpectra-history.md) · [15 competitors and primary sources](02-competitors.md) · [US prospects, pilot, economics and 90-day plan](03-us-pilot.md) · [Pilot calculator](pilot-economics.html)

## The main gap to test

A successful rerun is useful only when it tests the intended change under applicable conditions. The team may have a passing log, an approved design revision and a merged firmware fix, yet still lack proof that the right image ran on the right unit. Someone has to reconcile these records before a release reviewer can use them. That last step can extend across systems owned by different teams.

**The commercial hypothesis is specific.** A US lab with frequent releases, existing tools and limited internal automation support may pay one supplier to take responsibility for assembling and maintaining that proof. Its value depends on the number of cases, the time the buyer can recover and the cost of configuring existing tools. Public evidence supports the task. Only a paid comparison will establish the market.

### What the evidence says

- **The work is real.** [FieldAI's Irvine role](https://jobs.lever.co/field-ai/9e451b91-7633-4b86-bf64-38cd7bd6a8dc) combines release validation, Jira evidence and confirmation of late fixes. [Gather AI's Pittsburgh role](https://job-boards.greenhouse.io/gatherai/jobs/5280050007) connects requirements, fixtures, integration and change verification. [Glydways](https://job-boards.greenhouse.io/glydways/jobs/5236046007) assigns engineers responsibility for test failures through verification of the fix. Hiring can mean a preference to build internally.
- **The failure mode is documented.** [NASA's connector tracking lesson](https://llis.nasa.gov/lesson/3757) describes difficulty determining whether the final connector configuration had been retested. It also explains why elaborate tracking could be excessive for one flight. That is a useful reason to seek repeated campaigns, not evidence of robotics market size.
- **Some teams already do this well.** [Zipline's account of a 2025 test](https://www.zipline.com/newsroom/inside-how-zipline-tests-and-improves-safety-systems) traces a fault from logs through a software change and replay of the same physical scenario within a day. Use that as a process benchmark. It does not imply Zipline needs this service.
- **The competition is close.** [Alloy](https://docs.usealloy.ai/docs/use-cases/validation) compares builds and checks logs. [Dagmont](https://dagmont.com/products/deployment-intelligence/) links corrections and retests to deployment acceptance. [Trace.Space](https://www.trace.space/blog/ai-test-impact-analysis) tracks variants and affected tests. [Soliton](https://www.solitontech.com/ai-and-data-for-engineering-teams) builds custom workflows in customer labs. The question is whether a specific buyer can get the desired record from its current systems at a reasonable cost.

## Why this starting point

Xpectra's earlier product collected telemetry, preserved run context, decoded specialized formats and supported playback. The repositories include two TDMS implementations, a Python client, a Go ingestion service and a console with engineering events. They provide an informed starting point for reading physical evidence. The new site demonstrates a much wider ambition with scripted scenarios. It does not establish an operating portfolio of specialist AI models, production integrations or customer results.

| Starting offer | Reason to consider it | Reason to choose or defer |
| --- | --- | --- |
| Verify a fix on an existing test bench | One owner can judge a replay of a completed case. Xpectra understands the data. | **Choose first.** Prove lower effort and reliable rejection of misleading passes. |
| Replace telemetry infrastructure | Closest match to the old code. | Migration competes with installed systems, Nominal and Sift before demonstrating value. |
| Run company-wide engineering AI integration | A larger engagement may appeal to a CTO. | Hard to price or evaluate across unrelated teams. Istari and engineering services firms already sell this work. |
| Automate drawing, component and procurement decisions | The existing site already describes these scenarios. | New technical data, different buyers and weak evidence of reusable implementation. Revisit when a paying customer needs a specific change linked to a test. |

US commercial robotics is a first sales segment, not a conclusion about where the largest market lies. Prioritize labs with recurring tests, several live revisions and a release deadline. Defer programs requiring complex access approvals or certification work. If the same evidence problem is stronger in a US power electronics lab, test that adjacent segment with the same acceptance criteria before expanding the product.

## What the company should sell

**Offer a 30-day paid pilot after access is ready.** One test station, one product family, one source of build information and one Jira project. Start with exported records. Use software rules for identity, units, comparability and measurements. Use AI for finding references in unstructured notes, explaining differences and drafting the review. Measure its contribution separately.

**Try $12,000 for the pilot, credited toward $36,000 for year one.** These are proposed price tests. At an illustrative 48 relevant cases per month, 75 minutes saved per case, four hours of monthly upkeep and a loaded cost of $120 per hour, annual capacity value is $80,640 before the fee. If the saving is only 30 minutes, that falls to $28,800. Verify actual volume and effort before quoting.

**Expand in the order customers pay for it.** First assemble a trustworthy retest record. Next identify affected runs when an engineering change arrives. Then assemble release evidence across stations. Introduce a shared model gateway, broader integrations or private model hosting when several workflows require them. Keep customer-specific details in configuration so the second installation takes materially less time.

## How this grows into company-wide AI integration

After the first two pilots, keep a small implementation team close to the lab. Package the software that recurs across customers and charge separately for one-off design work. Ask each new department to name the decision it owns, the record it trusts and the error that would make it stop using the system.

| Next buyer | Workflow to add after a paid request | What stays under human control |
| --- | --- | --- |
| Firmware lead | Connect the installed image to a build manifest and related pull requests. Suggest the regression cases affected by a change and link prior failures. | An engineer selects the tests and approves code changes. |
| Systems and quality leads | Connect a product revision to requirements and earlier physical results. Draft the list of evidence that needs refreshing before review. | The authority for the requirement decides which results may carry forward. |
| Hardware program lead | Assemble a release review from approved issues, outstanding exceptions and missing retests. Surface disagreements between teams. | The program owner decides whether to ship or grant an exception. |
| Design and supply chain leads | When an alternate part is proposed, identify affected assemblies, firmware dependencies and existing qualification evidence. | Design and purchasing approve the substitution and commercial action. |

For each workflow, record the baseline, deployment cost, model and rule versions, reviewer corrections and time saved. Reuse customer-approved identity, permissions, retrieval and evaluation tools. Offer ongoing maintenance when a change to a model, instrument or source system can affect a reviewed decision. These shared capabilities are the route to the wider company AI offering.

## How the website should change

**Proposed headline**
Know which test proves the fix.

**Supporting copy**
We help US robotics teams match failed tests to hardware revisions, firmware builds and retests. Your engineers get the source evidence and open questions in Jira before release review.

**Call to action**
Walk through a failed test with us.

Show an anonymized or clearly synthetic example where the first green result is rejected because it came from a different board. Show the correct rerun, a missing field and the reviewer's decision. Leave performance claims, logos and deployment guarantees off the page until a customer can verify them. Keep the wider AI vision in the roadmap.

## First decision

Run 12 US interviews and ask for an actual failure and a misleading pass. Limit development to a replay until the team has seen five cases, received three usable datasets and found two buyers willing to discuss a priced project. Require a paid pilot before a production integration. If the best available script produces equally credible records for less, recommend it and move on.

The analysis uses the authenticated repository inventory and public sources checked on 19 December 2026. No customer interviews, competitive product trials or paid commitments are implied. This folder includes private repository references and commercial assumptions. Review it before publishing to the public website repository.
