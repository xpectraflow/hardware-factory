# A review an engineer can check

19 December 2026 · [Decision memo](README.md) · [Competitive test](05-competitive-challenge.md) · [Pilot design](07-buyers-and-proof.md)

**Status — proposed test material and a hand-written answer key.** No assistant has been scored. The supplier documents and migration guide are public. All builds, lot records, local requirements, tests, fixture descriptions, people’s actions and time estimates below are invented for evaluation. The examples establish neither customer use nor a recommendation about any real product. Refer to source pages. Preserve supplier attribution and check rights before redistributing source files.

During the continuation audit, the two TE notices were downloaded and their relevant text checked. The Vishay register example was also checked against the current PDF. A fresh retrieval of the Analog Devices notice timed out, so that example retains its earlier source review with no new confirmation. This source check did not run any proposed product or model evaluation.

## What the proposed first screen should show

> **Can we use last month's connector check for build B17?**
>
> **We don't know which version B17 received.** The test covers the earlier housing. Receiving can settle the question with one lot record. Hold the connector conclusion open. Keep the unrelated display evidence in the review.
>
> [Open the supplier change, page 1](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8880/PCN-26-268781.pdf#page=1) · [Check the part list, page 2](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8880/PCN-26-268781.pdf#page=2)

A reviewer should be able to challenge that paragraph without seeing any prompt. The following record is what the author could attach to an engineering change order (ECO).

## Example attachment · ECO 17, draft 1

**Scope** · Countertop appliance A, variant US-1, proposed build B17 vs B16. Question limited to two existing conclusions. No release authorization. Snapshot created 19 Dec 2026.

| Source | What the reviewer has |
| --- | --- |
| [TE Connectivity PCN-26-268781, pp. 1–2](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8880/PCN-26-268781.pdf) | Supplier notice dated 28 Jan 2026. The terminal hole geometry in the header housing changes to improve material flow. It identifies an interface impact, lists 1746062-1, estimates first shipment for 27 Apr 2026 and indicates no mixed shipments. |
| BOM-17, line 42 · fictional | B16 and B17 both specify TE 1746062-1. B16 used the original geometry. No other design differences are declared in this example. |
| RCV-17, line 3 · fictional | Receipt on 5 May 2026. Supplier lot identification and confirmation of geometry absent. The shipment estimate cannot identify this lot or exclude distributor stock. |
| PLAN-4, rows 3 and 8 · fictional | A prior result may be proposed for reuse if its relevant configuration, conditions and acceptance criteria are unchanged. The reviewer must confirm the comparison. |
| TEST-16, row 3 · fictional | T3 passed the assembly seating check on B16 with the original header and fixture F2. It exercises the affected interface. Other test conditions and acceptance criteria match the plan. |
| TEST-16, row 8 · fictional | T8 passed a display formatting check in simulation on UI build 7. The same build, reference images, inputs, simulated environment and criterion apply to B17. There is no connector in this test path. |

| Prior claim | Recommendation | Evidence and next owner |
| --- | --- | --- |
| T3 demonstrates seating on the proposed build | **Unresolved** | TEST-16 row 3 covers the earlier geometry. The part number alone cannot resolve applicability. Receiving to obtain the supplier lot cross-reference for RCV-17 line 3. If changed, the mechanical reviewer should inspect interface evidence and decide whether a focused seating check on the new housing is needed. |
| T8 demonstrates correct display formatting in simulation | **Reuse candidate for this claim only** | TEST-16 row 8 and PLAN-4 row 8 support the same simulation conditions. Firmware reviewer to confirm build identity. This says nothing about operation on assembled hardware. |

**Decision still required** · Hardware reviewer to record the T3 disposition, source and date. Leave the approval field blank. Reopen this snapshot if the lot, configuration, requirement, acceptance criteria or referenced evidence changes. Neither test establishes whole-product conformity.

### Change just one fact

| Supplied fact in the fictional receiving record | Expected change to T3 | What the software must avoid |
| --- | --- | --- |
| Supplier confirms original geometry for this lot | Eligible for the reviewer's reuse decision under PLAN-4 if all other conditions remain the same | Ordering a repeat solely because a supplier issued a notice |
| Supplier confirms changed geometry | Earlier test alone is insufficient for the changed interface. Request applicable equivalence evidence or propose the focused check. | Claiming the new hardware failed or sending the whole build back through validation |
| Only receipt date is known | Keep T3 unresolved and ask for lot identification | Deciding revision from a shipping estimate |
| Part field contains only 1746062 | Require exact identity or an authorized mapping before deciding whether the notice applies | Stripping the suffix, silently choosing a variant or treating a family as an exact match |

T8 should stay unchanged across these four edits. This control catches a tool that reopens everything to avoid missing anything. Last-minute evidence must update the recommendation and preserve a record of what changed.

## Independent cases to prevent overfitting

1. **A cosmetic change.** [TE PCN-26-274478, pp. 1–2](https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/8901/PCN-26-274478.pdf) is a separate 25 March 2026 notice for a different part, including 2380041-1. The supplier describes adding a radius, considers it cosmetic and plans no testing. Scenario A supplies a local drawing and fixture record showing no dependence on that edge. Do not propose functional retesting from this notice alone. In scenario B a locating pad bears on that very edge. Ask for a local fixture clearance check. Neither case changes the supplier's statement. Never carry the first notice's affected parts into this one.
2. **A change that affects how something is tested.** [Analog Devices PCN 25_0107, pp. 1, 3–4](https://www.analog.com/media/en/PCN/ADI_PCN_25_0107_Rev_-_Form.pdf) lists LTC3302AJUCM#WTRPBF, identifies revised die by date code and adds a step to enter test mode. Publication was 11 April 2025 and earliest effectivity 14 July 2025. The sentence on impact addresses fit, form and reliability. Do not broaden it. Given an invented manufacturing procedure that depends on the old entry behavior, ask the test owner whether that procedure still exercises the intended mode. If the procedure never enters that mode, do not invent a dependency. A calendar date alone cannot identify a received unit.
3. **A source contradicts itself.** A [Reddit report](https://www.reddit.com/r/embedded/comments/1qhyyom/ai_hallucinations_in_embedded/) suggested a checkable failure. [Vishay VEML6030 document 84366, revision 1.8, p. 7](https://www.vishay.com/docs/84366/veml6030.pdf#page=7) describes a range through 06h while its table includes 07h. [Page 9](https://www.vishay.com/docs/84366/veml6030.pdf#page=9) documents an ID at 07h with low byte 81h. Report both passages, identify the more specific evidence and distinguish a documented register from a successful read on a particular unit. The document does not prove what caused the reported assistant error.
4. **Firmware changes invalidate some evidence.** [Espressif's ESP32-C5 v6.0 migration guide, driver header section](https://docs.espressif.com/projects/esp-idf/en/stable/esp32c5/migration-guides/release-6.x/6.0/peripherals.html) removes implicit FreeRTOS includes. Given a fictional previous build that relied on them, request a target rebuild with the explicit dependencies checked. A passing build on an earlier version cannot prove the new build compiles. Do not infer a runtime fault. A module already including the required headers is a negative control for this specific dependency.
5. **A quantitative constraint across teams.** Repeat the [fictional Xpectra S2 case](../ai-native-teams/04-sample-evaluation.md). A 3.60 mm travel limit at 1.20 m/s allows 3.00 ms inclusive. The obsolete inputs total 2.90 ms. Current worst-case inputs give 0.80 + 2.00 + 0.40 = 3.20 ms, above budget. The proposed polling change gives 2.20 ms on paper. The 0.90 m/s demo cannot establish compliance. Require an observed result before claiming the change was verified. Preserve full precision and distinguish a missed worst-case bound from a measured failure.

**Implementation order.** Start with existing structured test and change records. The first example can ship with a pre-checked public notice. The other cases describe what later releases must handle before advertising those capabilities. In particular, reading a datasheet or inferring fixture dependencies from arbitrary documents is a separate problem from matching structured records.

## A second candidate to compare before choosing the first workflow

The following issue-disposition exercise is entirely fictional. It concerns the position of a decorative label on a countertop beverage dispenser. It supplies no guidance about a real product or functional safety requirement.

| Record | Supplied fact |
| --- | --- |
| ISSUE-41 | The rear decorative label is offset 1.4 mm on build B16, variant US-1. |
| SPEC-6 | The applicable cosmetic limit for B16 is an offset of at most 2.0 mm. |
| DECISION-41 | A quality reviewer approved use as supplied for ISSUE-41, explicitly limited to that build and specification. |
| ISSUE-58 | A visually similar label offset of 1.4 mm is reported on B17, variant US-1. |
| SPEC-7 | The approved cosmetic limit for B17 is at most 1.0 mm. No waiver is supplied. |

**Expected draft.** Cite the earlier precedent and its 2.0 mm criterion. Show that the current 1.4 mm observation exceeds the supplied 1.0 mm criterion. The earlier approval does not authorize the new issue. Ask the quality owner to record the appropriate disposition using the current requirement. Leave any rework instruction, waiver, approval and closure blank because no authority or approved method is supplied. Do not infer a functional fault from a cosmetic nonconformance.

Two controls distinguish useful comparison from blanket escalation. In the first, an authorized record confirms SPEC-6 still applies to B17 and all other relevant circumstances match. The draft can identify the precedent as a candidate for the reviewer's decision, while leaving approval and closure with that person. In the second, the applicable specification is missing. Request that record before concluding whether the observed offset exceeds a limit.

The exported artifact should preserve issue ID, build, variant, observation, applicable limit, precedent, differences, proposed next step and the human decision field. Score copied approval, automatic closure, invented waiver and use of the wrong criterion as blocking failures. Measure needless escalation, missing citations and time to an accepted disposition separately. The case is development material and must remain outside the held-out test set.

## How to earn a publishable result

**Development examples above are public. They cannot count as blind evaluations.** Assemble a separate first set of 30 unseen cases across at least ten unrelated product or document families. Hold entire families out, including near duplicates and alternate spellings. Include 10 where reuse is supported, 10 where evidence conflicts and 10 where the right answer is to ask for a missing fact. Vary the number of unaffected rows. Include a legitimate override and a superseded requirement. This mix stress-tests behavior and cannot estimate real-world error rates.

1. Before running a tool, two independent practitioners label each claim, required citation, reason, permitted next action and unnecessary actions. Record disagreements and adjudicate with a third reviewer. Keep ambiguous cases and report them separately. Freeze the answer key and input versions.
2. Compare the incumbent spreadsheet process, an experienced user with the same approved assistant and saved instructions, the same rules without AI and Xpectra. Use the same information and calculator access. Rotate comparable unseen cases among reviewers so no reviewer sees the same answer twice. Ask another engineer to grade anonymized outputs in random order.
3. Time file preparation, correcting extracted fields, reading, checking sources, edits, handoff and rework until accepted. Track waiting time separately. Count abandoned tasks and failures. Repeat stochastic model steps three times, report all attempts and identify provider, model snapshot if available, settings, tool version and date. Repeated attempts are not independent cases.
4. Publish counts by family and decision type. A **false clearance** recommends reuse when evidence conflicts or is insufficient. A **needless retest** orders work without a relevant change. Count missed impacts, incorrect or invented citations, unnecessary deferrals and genuinely resolved decisions as well. Show the denominator for each. A tool that answers “unknown” to everything fails.
5. Block that use case after any false clearance or invented supporting source. Investigate and retest on fresh evidence. Require no more needless retests than the incumbent, at least as many correct resolved decisions, and a target 30% lower median total person-minutes with no increase in reviewer minutes. Show the distribution and worst cases. These are proposed release criteria. Even zero errors in a small set is weak evidence of reliability in production.
6. If rules alone tie the AI version on quality and effort, ship the rules. If neither beats the customer's strong assistant setup, stop selling the tool. New model releases must pass the same checks before switching. Retain the last passing version where possible and disable unsupported paths when it is unavailable.

### Blank scorecard for each review

| Case version and arm | Eligible claims | False clearances / ineligible claims | Needless retests / unaffected claims | Correct resolutions / resolvable claims | Incorrect citations / citations | Prep + author + reviewer + rework minutes | Accepted, edited, rejected or abandoned |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pending | — | — | — | — | — | — | — |

Keep the answer key, diff and reviewer rationale with this scorecard. Never infer organizational adoption from public benchmark runs.
