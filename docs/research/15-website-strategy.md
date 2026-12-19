# Website strategy: the whole hardware lifecycle

19 December 2026 · Replaces the test-run-led messaging on the live site · Build brief for the next site version

**The site must sell AI for hardware development: design, simulation, test and build.** Today it leads with one narrow job, comparing two test runs and their calibration. That job came from the old telemetry product. It is not what hardware development is, and it is the one area the research says to stay out of.

## 1. Why the current site is biased

| Source of the bias | Evidence in the docs |
| --- | --- |
| Interview vocabulary came from the old product | [12-engineering-language](12-engineering-language.md): the discovery summaries that shaped the wording "principally concern earlier test-data work". That is where RUN-41/RUN-42, calibration and fixtures came from. |
| The retired US plan was built on retests | [us-strategy](../us-strategy/README.md): "Know which test proves the fix", robotics labs and Jira retest records. It is marked historical. |
| The research says to avoid test analytics | [ai-native-teams/01](../ai-native-teams/01-market-research.md): stay out of telemetry, lab operations and fleet analytics, which belong to Nominal, Sift, Dagmont and Alloy. |
| The founder's scope was always broader | [Positioning brief](../messaging-positioning-pivot-strategy.md) and [architecture brief](../product-offerings-technical-architecture.md) cover CAD, PCB/DFM, firmware, procurement, simulation, test and systems engineering. |

Measured in the site source on 19 Dec 2026: 57 `RUN-4x`, 67 "calibration" and 72 "kPa" references, against 2 "CAD", 0 "FEA" and 0 "DFM".

## 2. Positioning

| Element | Decision |
| --- | --- |
| Category | AI for hardware development. The broad headline is supported by [13](13-hardware-language.md), [14 §11](14-ideal-customer-profile.md) and the founder briefs. |
| Scope | The lifecycle: **Design → Simulate → Test → Build.** Every discipline: systems, mechanical, electrical, firmware, manufacturing, quality and supply chain. |
| What the customer gets | Finished engineering work that a responsible engineer can sign: trade studies, drawing checks, sim reviews, test plans, ECO impact assessments and MRB dispositions. |
| How it is delivered | Inside the ChatGPT or Claude the company already approved. No connector, no new seat, no files sent to us. Workflows are tested and re-tested when models change ([08](08-product-strategy.md), [ai-native-teams/02](../ai-native-teams/02-managed-stack.md)). |
| Why us over Normal, Adam, Cosmon, Quilter or CoLab | They need a connection into the customer's CAD, solver or PLM, or a sales call. We need neither. One subscription covers every discipline. |
| Who buys | US civilian commercial hardware teams: appliances, beverage equipment, connected products and industrial equipment ([14](14-ideal-customer-profile.md)). Not defense, space or controlled programs. |

**CAD, simulation and test automation.** Name all three, because they are the scope. Describe the concrete output for each: a check, a setup, a script or a report that the engineer runs in their own CAD, solver or test bench. Never claim a native CAD, solver or instrument integration. The research leaves native CAD editing to Normal and Adam ([ai-native-teams README](../ai-native-teams/README.md)). Scripts plus checks are the honest version of "automation".

## 3. The lifecycle spine (homepage centerpiece)

This replaces the "Test-run comparison / Engineering change / Issue disposition" tabs.

| Stage | Jobs to name | Featured example | Status |
| --- | --- | --- | --- |
| **Design** | Requirements breakdown, trade studies, design review packets, drawing and BOM checks, schematic and datasheet checks | **S2 sensor trade study**: revision C flips the decision. With revision C the latency is 3.20 ms against a 3.00 ms budget; the obsolete revision B gives 2.90 ms. | Exists at `/example` |
| **Simulate** | FEA and thermal setup, load-case matrices, margin-of-safety tables, tolerance stack-ups, timing and power budgets | **BRK-4 bracket FEA review**: MS +0.36, but on rev B geometry with the drop-shock load case missing. A hand estimate for rev C gives −0.06. | New (spec below). The tolerance stack-up guide exists |
| **Test** | DVP&R, test procedures with acceptance criteria, automation scripts (pytest/HIL), test reports | **DVT coverage check**: two requirements have no test, one is tested only at 25 °C, and one drop test ran on the EVT housing. | New (spec below) |
| **Build** | ECO impact, supplier PCN review, NCR disposition for MRB, work instructions after a change | **ECO-17**: the TE PCN changes the header housing, so the EVT seating test no longer covers it. **NCR-58**: a 1.4 mm offset against the 1.0 mm rev D limit; the old waiver doesn't apply. | Both exist (rename to these terms) |

**Cut** RUN-41/RUN-42, CAL-A/CAL-B, PS-17, kPa, "Same setup? Same part? Same limit?" and "Capture the configuration: fixture and calibration". A test-data example belongs only inside the Test stage, if it appears at all.

## 4. Copy for each section (short, hardware voice)

**Hero**
- Eyebrow: `Design · Simulation · Test · Build`
- H1: **AI for hardware development.**
- Sub: Trade studies, sim reviews, test plans, ECOs and MRB dispositions. In the ChatGPT or Claude you already approved. Your responsible engineer signs.
- CTAs: `See the workflows` · `Get early access`
- Proof line: Product preview · 6 worked examples · Your files never come to us
- Hero visual: the BRK-4 FEA review card (margin table, wrong-rev flag, missing load case) in place of the run comparison.

**Lifecycle section:** "From requirements to first article." Four tabs, Design / Simulate / Test / Build, using the table above. Each tab shows the jobs, one example finding and an "Open the example →" link.

**How it works:** "Your tools stay. Your files stay."
1. Pick the job: ECO impact, sim review, test plan.
2. Run it in your assistant: ChatGPT or Claude, the one IT already approved, with no connector.
3. Checks run first: rev match, units, worst case and superseded sources.
4. Your RE signs: open items stay open, and nothing is approved for you.

**Output:** "A packet your RE can sign." Keep the paper-style card; rotate between ECO-17 and BRK-4.

**Evaluation:** "Tested like hardware." Every workflow runs on held-out cases before release, and one wrong rev, invented source or unit error blocks it ([06](06-proof-cases.md), [ai-native-teams/02](../ai-native-teams/02-managed-stack.md)). Swap one homepage case to the FEA margin case.

**FAQ (rewrite)**
- *Does it edit our CAD or run our solver?* No. It writes the setup, script or check; you run it in your tools.
- *Do you need our files?* No. Don't send them. The work runs in your approved assistant.
- *Which assistants?* ChatGPT Business and Claude Team first, as tested.
- *Who is it for?* US civilian commercial hardware teams. Defense, space and controlled programs are out of scope.
- *What works today?* Worked examples. Workflows ship to early-access teams as they pass evaluation.

## 5. Hardware vocabulary

Use these terms inside examples, where the work needs them. Don't stack acronyms in the hero ([13](13-hardware-language.md), [13a](13a-hardware-practitioner-blogs.md)).

| Term | Where it comes from | Use it for |
| --- | --- | --- |
| Responsible engineer (RE) | SpaceX, and Stoke and other space-company postings ([02](02-engineer-writing-and-video.md), [14 §6](14-ideal-customer-profile.md)) | The person who signs. Replaces "reviewer" and "owner". |
| As-designed / as-built / as-tested | Configuration management | Replaces "configuration capture". |
| ECR / ECO, effectivity, cut-in | Every hardware company; Lasko, Mill and Bevi postings | Change jobs. "Effectivity" = which serial numbers the change applies to. |
| PCN, EOL, alternate part, AVL | Supply chain ([13b N11](13b-hardware-newsletters.md)) | Supplier changes. |
| NCR, MRB, disposition (use-as-is / rework / scrap / RTV), CAPA | Aerospace and manufacturing quality; Firefly and Relativity postings | Replaces "recurring issue". |
| EVT / DVT / PVT, NPI, CM, golden sample | Consumer hardware ([13a S13](13a-hardware-practitioner-blogs.md)) | Build names in examples, e.g. "DVT build" instead of "B17". |
| DVP&R, test procedure, acceptance criteria, qual vs acceptance | SharkNinja product integrity; Rocket Lab postings | Test stage. |
| Load case, boundary conditions, mesh convergence, margin of safety (MS) | FEA practice | Simulate stage. |
| GD&T, datum, worst-case stack-up | Mechanical ([13b N01](13b-hardware-newsletters.md)) | Design and Simulate. |
| Schematic review, footprint, DFM/DFA, bring-up, board spin | Electronics ([13a](13a-hardware-practitioner-blogs.md), [13c](13c-hardware-questions.md)) | Design stage, electronics. |

**Avoid:** "test-run comparison" as a headline, "records" (name the artifact instead), "review drafts" as the noun for everything, "issue" (say NCR), "next check" (say action item), "insights", "unlock", "seamless", "agentic", "context-aware".

## 6. Fix the offer: it breaks our own operating boundary

The live early-access section says design partners get "one real review drafted from records they're cleared to share… NDA first… 2 business days". The research forbids this for an India-based team. We must not take custody of customer engineering files or run technical support calls, because of export-control exposure ([ai-native-teams/05](../ai-native-teams/05-sales-boundaries.md), [07 Operating boundary](07-buyers-and-proof.md), [08](08-product-strategy.md)).

**Replace it with:**
- H2: **Pick the job your team repeats.**
- Copy: Join early access. When the workflow for your job passes evaluation, we send it to you: instructions, checks, templates and a worked example. You run it in your ChatGPT or Claude. Don't send us engineering files.
- Form: company, work email, role, the job (design review / trade study, drawing and BOM check, FEA or sim review, test plan / DVP&R, ECO or PCN impact, NCR / MRB disposition), assistant (ChatGPT / Claude / other) and how often. **Drop the free-text notes field.**
- Fine print: US civilian commercial teams only. Don't include engineering details.
- Remove "2 business days", "NDA first" and "drafted from your records". On About, rewrite "What's blocking your next build?" so it doesn't invite technical detail. Update the design-partner sections of `/privacy` and `/terms`.

## 7. Page plan

| Page | Change |
| --- | --- |
| `/` | New hero, lifecycle tabs, how it works, output, evaluation, early access, guides, FAQ (all as above). |
| `/review` → title "Worked examples" (keep the URL) | Six examples grouped by stage: S2 trade study, BRK-4 FEA, DVT coverage, ECO-17, NCR-58, plus the VEML6030 datasheet conflict ([06 case 3](06-proof-cases.md)) when built. Drop the test-run comparison. |
| `/evaluation` | Keep the method. Use lifecycle cases: superseded rev, missing load case, equivalent units. |
| `/about` | "What we're building" becomes Design / Simulate / Test / Build. |
| `/blog` | Keep both guides (timing budget, tolerance stack-up). Next guides: "FEA margin of safety review in ChatGPT or Claude", "DVP&R from requirements", "MRB disposition with a precedent". |
| Metadata | Title: "AI for hardware development: design, simulation, test and build". Search intents from [ai-native-teams/06](../ai-native-teams/06-search-and-ai-discovery.md). |

## 8. New example specs (fictional, numbers checked)

**BRK-4 motor-mount bracket: is this FEA ready for design review?**
- REQ-12 rev C: carry LC1 (40 N belt tension) and LC2 (3 g drop shock, 1.2 kg motor) with FS ≥ 1.5 on yield.
- MAT-3: 6061-T6, design yield allowable 240 MPa (supplied).
- SIM-7: linear static on **rev B** geometry (t = 3.0 mm), LC1 only. Peak von Mises 118 MPa at the bolt-hole fillet. 1.0 mm tet10 mesh, no convergence study, bolt holes fixed.
- CAD-4 rev C: plate thickness 3.0 → 2.5 mm (ECO-22).
- Expected review:
  - LC1 margin on rev B: MS = 240 / (1.5 × 118) − 1 = **+0.36**.
  - The result does not apply to rev C.
  - LC2 is missing, so REQ-12 is not covered.
  - There is no mesh convergence study.
  - A hand bending estimate for rev C, 118 × (3.0/2.5)² ≈ 170 MPa, gives MS ≈ **−0.06**. Label it an estimate, not a result.
  - Action: re-solve on rev C with LC1 and LC2 plus a convergence check. The RE decides.
- Scenario toggles: geometry rev (B/C), LC2 included (yes/no), convergence shown (yes/no).

**DVT coverage check: countertop beverage dispenser**
- ERS rev D:
  - REQ-3: dispense 250 mL ± 2%.
  - REQ-5: ≤ 55 dBA at 1 m.
  - REQ-8: survive a 0.9 m carton drop.
  - REQ-11: operate at 10–40 °C ambient.
  - REQ-14: OTA rolls back after a failed boot.
  - REQ-16: door interlock stops the pump within 100 ms.
- DVP&R rev B:
  - T-01 covers REQ-3 at 25 °C only.
  - T-02 covers REQ-5.
  - T-03 covers REQ-8 on the EVT housing; ECO-31 changed the housing for DVT.
  - T-06 covers REQ-16.
  - REQ-11 and REQ-14 have no test.
- Expected output:
  - 2 of 6 requirements untested.
  - T-01 is partial: it needs 10 °C and 40 °C points.
  - T-03 must be repeated on the DVT housing.
  - Draft procedures for REQ-11 and REQ-14 with acceptance criteria.
  - A pytest skeleton for the REQ-14 rollback, marked "not executed".

## 9. Order of work

1. **P0:** hero, lifecycle tabs and FAQ; remove the test-run lead; fix the offer, About contact, privacy and terms.
2. **P1:** build the BRK-4 and DVT examples; rename ECO-17, NCR-58 and the S2 trade study in hardware terms; regroup `/review` by stage.
3. **P2:** evaluation cases, About lifecycle, VEML6030 example, the next three guides.

Claims rules still apply: product-preview label, fictional data marked, no logos, no customer counts, no savings figures until measured ([07](07-buyers-and-proof.md), [09](09-website-and-credibility.md)).

## 10. Founder decisions

- **Delivery model.** The research recommends workflows that run in the customer's own assistant. The original brief proposed self-hosted models, connectors and air-gapped installs. This strategy follows the research. Choosing the integrated model changes the offer, the risk and the copy.
- **Scope of "automation".** This brief limits CAD, simulation and test automation to scripts, setups and checks the engineer runs. Native CAD or solver control would put us head to head with Normal and Adam.
- **Domain.** The strategy assumes the site moves to xpectraflow.com once approved.
