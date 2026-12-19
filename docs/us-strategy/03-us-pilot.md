# US pilot and first 90 days

> **Historical research.** The integration and pilot proposal has been retired. See the [current strategy for AI-native hardware teams](../ai-native-teams/README.md).

**Commercial proposal · 19 December 2026 · [Founder brief](README.md) · [Competitive tests](02-competitors.md)**

Sell a paid implementation to a US commercial robotics team that routinely assembles failure and retest evidence. Start with one product family, one test station, a build manifest and one Jira project. Deliver a reviewable record to the people who already decide whether a fix is verified. The proposed price, savings, volumes, schedule and thresholds below are experiments. None is an observed customer result.

## Who qualifies

The first customer has a US budget owner and US lab, multiple hardware revisions, recurring regression campaigns and an upcoming release. A useful starting profile is a commercial warehouse, inspection or mobile robotics manufacturer with a test lead and a firmware lead who share responsibility for a release. Prefer a team with a stable Python or LabVIEW export and existing version records. Let actual file prevalence decide which adapter is built first.

| Person | Decision | What to ask for |
| --- | --- | --- |
| VP of Engineering or director of hardware | Funds the project and values the time returned to engineering | The next release date, monthly investigation volume and a budget owner for support |
| Validation or test lead | Owns the acceptance procedure and can stop the pilot | Two completed tickets, one rejected rerun and the rules for equivalent hardware |
| Firmware or system engineer | Knows what actually reached the device | A run manifest or device readback that can distinguish a built image from an installed one |
| Lab owner and IT reviewer | Set access, storage and retention boundaries | Approved read-only export, authorized reviewers, approved model endpoint and deletion procedure |
| Quality or release authority | Makes the final decision | An example of evidence accepted and evidence rejected at the last review |

**Decline or rescope** when the work is a one-off qualification, the team already has complete records at low cost, the required identifiers cannot be captured, or the only request is for an automated release decision. Keep defense, controlled technical data and safety certification outside the first offer. US-only sales do not establish who may access a customer's files. Require the customer to confirm the specific access and processing arrangement before receiving any records.

## Where to start conversations

Public role descriptions can expire. These examples identify a job to investigate, not a claim of an open vacancy, unmet need, commercial relationship or buying intent. Approach only US commercial teams with a permitted sample. No outreach is assumed.

| Priority | US account and observed work | Opening question |
| --- | --- | --- |
| 1 | [FieldAI in Irvine](https://jobs.lever.co/field-ai/9e451b91-7633-4b86-bf64-38cd7bd6a8dc) describes attaching robot, build, steps, data and logs to Jira, confirming late fixes and handing off releases. | When a late fix arrives, how does the release owner tell which robots were rerun on the intended build? |
| 2 | [Gather AI in Pittsburgh](https://job-boards.greenhouse.io/gatherai/jobs/5280050007) describes a small team responsible for warehouse hardware, verification plans, fixtures, firmware integration and design change evidence. | Which change on a drone, vision unit or charger most recently sent an engineer back to reconstruct a test? |
| 3 | [Gecko Robotics in Pittsburgh](https://jobs.ashbyhq.com/gecko-robotics/caa400fb-c6bd-4d87-8a7d-b25fa49aa874) describes recurring mechanical and software release testing. Restrict discussion to eligible commercial work. | How much of last week's test work went into assembling the verification record after troubleshooting? |
| Benchmark | [Figure in San Jose](https://job-boards.greenhouse.io/figureai/jobs/4613433006?gh_src=rolewire.app) described building internal automation across real hardware and continuous integration. | Which proof is still assembled manually even with an internal test infrastructure team? |
| Adjacent | [Amperesand in Reno](https://job-boards.greenhouse.io/amperesand/jobs/4557419009) describes Jira investigations across firmware, electrical and mechanical failures in power systems. | Which evidence survives the handoff from failure analysis to the next lab run? |
| Adjacent | [Life360 in Fremont](https://job-boards.greenhouse.io/life360/jobs/8949348002) describes turning returned-device investigations into engineering issues. | Can the team tie a field problem back to the build and test that verifies a fix? |

Start with the first three and recruit peers with the same operating pattern in Southern California, the Bay Area and Pittsburgh. Treat Figure as an in-house benchmark. Hold the adjacent accounts until the primary interviews either confirm the workflow or point to a better one.

## Discovery before software

Ask the first contact to walk through an already closed case on a screen share. Keep data in the lab until the access terms are settled. Use a second case where the first rerun looked good but was rejected.

1. What changed between failure and retest? Where is the physical serial number, the installed build, the fixture ID and the effective procedure recorded?
2. Who looked in which tool, and for how many active minutes? Separate writing and checking from waiting for a rig, a repair or a reviewer.
3. Count distinct investigations in the last 30 days. How many had comparable evidence work? How often was a ticket reopened because the proof was incomplete?
4. Which existing license, engineer or integration could solve this already? Ask for a live demonstration. What did the last automation attempt cost to maintain?
5. Who can approve an implementation this quarter? Ask for a dated pilot decision and a sanitized sample, not a general expression of interest.

**Suggested outreach**

> Subject — How do you verify the last fix before a robot release?
>
> I’m working on a way to check a failed bench run against the build and hardware used for the retest. Could you walk me through one closed issue and a rerun your team rejected? We can start with a screen share. I’d like to see whether we can give your reviewer the evidence in Jira with less manual work.

## What the engineer receives

**Illustrative case only.** An actuator controller fails a settling-time test. Procedure P7 requires at most 150 ms for this test condition. The lab authorizes firmware 1.8.3 as the only change from 1.8.2. This example assumes the same unit and fixture are required. A different policy might permit a documented equivalent.

| Evidence | Original run R184 | Candidate R191 | Candidate R193 |
| --- | --- | --- | --- |
| Unit and board | A17, revision C | A19, revision D | A17, revision C |
| Installed firmware | 1.8.2 | 1.8.3 | 1.8.3 |
| Fixture and method | F2, valid calibration, P7 | F2, valid calibration, P7 | F2, valid calibration, P7 |
| Measured settling time | 182 ms | 126 ms | 132 ms |
| Record for the reviewer | Original failure | Exclude from this verification. Unit and board differ. | Eligible evidence for engineering review |

**Example Jira draft for ACT-42**

> R184 exceeded the P7 limit by 32 ms. R191 passed on another board and cannot verify this change. R193 measured 132 ms on the original A17 board after the approved firmware update. The procedure and fixture match. The validation lead should review the R193 trace and confirm that the remaining conditions match before closing ACT-42.
>
> Sources in this example include the R184 and R193 run manifests, the R191 serial scan, the firmware readbacks, F2's calibration record, the approved change and P7's settling-time check. A real draft must link each statement to a retrievable file, record or sample window.

Remove the R193 firmware readback and replay the same case. The expected result changes to **insufficient evidence**. A release tag, filename, nearby timestamp or model inference cannot prove what was installed. If the comparable rerun still fails, show the failure and keep the issue open.

## Implementation boundary

| Step | What to implement | What can go wrong |
| --- | --- | --- |
| Capture | Read one existing CSV or TDMS layout and a structured run manifest. Record unit, board, installed build, station, fixture, calibration at run time, procedure version, operating conditions, units and source references. | When IDs are missing, add a scan or a manifest at capture time. Stop reconstruction where no source exists. |
| Reconcile | Use a lab-approved rule for required matches and permitted differences. Check timestamp alignment, gaps, units, applicable limits and the actual changed field. Preserve all candidates and reasons for exclusion. | A later calibration or a newly approved drawing may not describe the earlier test. Never join by nearest timestamp alone. |
| Assist | Use one approved model to extract candidate issue references from notes, retrieve similar reviewed cases, summarize differences and draft questions with source links. | Treat notes as untrusted data. An unsupported suggestion stays out of the verified facts. Calculate measurements and eligibility in deterministic code. |
| Review | Return a proposed Jira comment and exportable evidence record. Show the original signal, source revision, check version, omissions and sign-off owner. | Start read-only. Require a reviewer before posting. No autonomous closure, release, device commands or editing the original run. |
| Maintain | Give the lab its mappings, test fixtures, runbook and a reviewer feedback log. Replay known cases whenever a model, prompt, parser or rule changes. | Fail back to the last approved rules and a manual review queue if a change introduces errors. Keep cases inside the customer's approved boundary. |

Run a rules-only baseline before adding the language model. Retain AI only where it lowers review effort or captures more verified references without making critical errors. Reusable software should consist of adapters, provenance checks, review templates and repeatable tests. Customer records and decisions stay with that customer.

## Thirty days after data access

| Window | Work and acceptance deliverable |
| --- | --- |
| Days 1–5 | Choose one station and failure type. Agree on the source of each field, eligible differences and baseline timing. Configure with ten historical examples. Have the lab privately label a separate evaluation set. |
| Days 6–12 | Build a read-only importer and identity checks. Return an exception list for incomplete data. If recurring cases lack reconstructible identifiers, pause automation and offer a capture improvement or stop. |
| Days 13–20 | Generate drafts. Compare existing practice, a simple script or configured incumbent, and the AI-assisted workflow on the same frozen cases. Report setup hours as well as per-case effort. |
| Days 21–30 | Run in parallel with normal work on ten consecutive eligible cases. Let reviewers classify errors. Hand over the replay suite, exception log, access removal steps and a measured business case. Extend observation by agreement if the volume is insufficient. |

### Acceptance criteria to agree before kickoff

- **Evidence quality.** Use 30 held-out examples, with ten valid passing retests, ten ineligible or still-failing reruns and ten incomplete or contradictory records. Include controlled corruptions only when separately labeled. Keep related runs together and hide final dispositions from the workflow. A buyer-appointed reviewer resolves disagreements.
- **Thresholds.** Accept at least nine of the ten valid examples as candidates for review. Accept zero of the other twenty. Every decisive value must have a retrievable source. Record omissions and false rejections. A single unsupported positive stops rollout until corrected and tested on fresh cases. A small clean sample cannot establish production reliability.
- **Net effort.** Time preparation, review, corrections and any new data entry. Compare the same tasks with matched reviewers, alternating order to reduce recall effects. Require at least a 30% reduction in median active minutes versus the best feasible alternative and no increase in reopened cases attributable to the workflow. Report raw counts. Use mean minutes saved across typical live cases for economics, including cases that still require manual work.
- **Independent use.** A customer engineer must change a fixture mapping and reproduce the result without a founder operating the system. Record whether the reviewer actually used the evidence in the scheduled review.

## Price and economic test

[Adjust the pilot assumptions in the offline calculator](pilot-economics.html)

Offer **$12,000 for one 30-day pilot**. Test **$36,000 for the first year** of a supported lab deployment including full credit for the pilot, leaving $24,000 on conversion. This covers one station and one evidence workflow. Quote additional hardware families and complex access needs separately. Treat both figures as proposals, pending buyer and delivery evidence.

Count distinct cases that require real evidence reconciliation. Do not multiply all successful runs, telemetry rows or alerts by an assumed value. Compare with the best feasible alternative in the same lab.

**Illustrative annual capacity value** = 12 × (monthly cases × mean active hours saved per case − monthly customer upkeep hours) × loaded hourly cost.

| Cases per month | Annual value before fee | After $36,000 fee | Recommendation at these assumptions |
| ---: | ---: | ---: | --- |
| 20 | $30,240 | −$5,760 | Recommend the lighter alternative. |
| 48 | $80,640 | $44,640 | Test a paid deployment. |
| 80 | $138,240 | $102,240 | Confirm handling effort and support load at volume. |

These examples assume 75 minutes saved per case, four customer upkeep hours per month and $120 per loaded hour. At those assumptions, 24 whole cases per month cover the fee and 44 reach twice the fee in capacity value. At only 30 minutes saved, 48 cases return $28,800 annually before fees. A 30% time improvement alone is insufficient. Reclaimed capacity is valuable only if the buyer can use it. Do not count it as payroll savings or add speculative avoided delay.

A steady-state year assumes twelve months of benefit. With one setup month yielding no benefit, the 48-case example returns $73,920 before fees over eleven months. Deduct the customer's one-time setup effort as well. At $120 per hour, more than 16 setup hours would push that first year below twice the fee.

**Seller check.** At an assumed $110 per delivery hour, 60 pilot hours and $900 in other direct costs consume $7,500. That leaves $4,500 before sales and overhead. A converted first year with another 44 support hours and $2,200 in operating costs leaves $21,460 on $36,000 revenue. Track actual labor from day one. If every customer requires a new parser, change process and deployment model, price the work as custom engineering or narrow the segment.

## Decision after 90 days

| When | Target and decision |
| --- | --- |
| Days 1–15 | Interview 12 US teams. Seek five actual case walkthroughs, three usable sanitized datasets and two buyers willing to discuss a priced statement of work. If the delay mostly comes from a scarce rig or physical repair, move on. |
| Days 16–45 | Secure a paid pilot and run the first comparison. If data is missing on most cases, test whether the buyer will fund capture improvements. Avoid using AI to fill the gaps. |
| Days 46–75 | Repeat with a second paying US team using the same software core. Target at most half the first installation's setup hours. Measure any custom development separately. |
| Days 76–90 | Continue product investment only after two paid pilots, one signed continuation, acceptable held-out and live performance and a repeatable installation. If buyers want only reports, sell a narrower reporting engagement. If a script wins, end this product bet. |

After repeatability is established, add the next workflow the same reviewer requests. The most natural candidate is a change review showing which prior results remain applicable and which need new evidence. Let the next commercial commitment fund the next integration.
