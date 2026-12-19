# A maintained AI workflow product for hardware teams

19 December 2026 · [Research decision](README.md) · Proposed product and delivery architecture

**The promise is to turn existing engineering records into work a colleague can review and use.** Xpectra maintains the workflow that reads those records, checks the result and produces the document. The company can use general models while owning the reliability and usability of this complete process.

The current website's copied prompts and self-scored exercises demonstrate ideas. A paid product needs executable behavior, consistent output, observable failures and continuing maintenance. The user should choose a task, supply the stated inputs, resolve flagged uncertainties and export the result. They should not have to design the workflow themselves.

**Keep the company broad and validate the first job**

The initial market is US commercial hardware development. The first buying team spans hardware, firmware, manufacturing and validation. The same source identifiers, configuration records and review mechanics can support several jobs.

| Candidate workflow | Supplied inputs | Finished output | Evidence supporting a test | Main reason it may fail |
| --- | --- | --- | --- | --- |
| Engineering change review | Change note, applicable requirement or limit, build identity and prior test summary | Editable review attachment with affected claims, source references, missing facts and proposed actions | Reddit R07–R16 and engineer accounts P1, P3 and B1 describe configuration and handoff problems | Records may be scattered. Trace.Space and other products already offer impact analysis. |
| Recurring issue disposition | Current issue, approved precedent, relevant revision and observed evidence | Draft disposition with differences, applicable precedent, open questions and proposed owner | Karan Talati's Y1 interview describes personally repeated disposition work | A superficially similar issue can require a different decision. Magenta offers adjacent workflows. |
| Supplier and manufacturing handoff | Approved change list, specification excerpts, supplier response and open items | Supplier questions, unresolved differences and a proposed evidence checklist | Reddit R13–R18 and R22–R24 show document and commercial handoff work | Procurement terms, inventory or supplier portals may require live access. |
| Verification preparation | Supplied requirements, test plan and measured result summaries | Draft test procedure or report with conditions, acceptance criteria and missing evidence | Reddit R19–R20 and engineer interviews B2–B3 support the need for repeatable, configuration-specific checks | The actual delay may be bench capacity. Generating a procedure cannot produce a measurement. |

Row references resolve to the [Reddit study](01-reddit-engineers.md) and [interview study](02-engineer-writing-and-video.md). These are inferred product candidates. Test the first two side by side, then build the better recurring purchase. Subsequent workflows need their own quality and demand tests. Neither a four-row roadmap nor a large alumni directory proves a large addressable market.

**What the customer receives**

1. A versioned task package with the input specification, workflow instructions, scripts, report templates, example records and declared capabilities.
2. Deterministic checks for supported identifiers, revisions, units, calculations, required fields and source-reference validity. Each check states its coverage.
3. Model assistance for extracting unstructured statements, proposing links and drafting explanations. Ambiguous extraction must be visible for correction. A model-proposed relationship remains tentative until supported.
4. An editable report, a machine-readable record and a manifest identifying the supplied files, package version, run date and available model information. The report distinguishes observation, inference, proposed work and approved decision.
5. A maintenance service covering compatibility, regression cases, supported formats, known limitations and replacement releases. Changes include a short explanation of their effect on outputs.

Source references should reach a page, row or supplied record identifier. A successful arithmetic check does not validate an extracted number. A matching test ID does not establish the same configuration. Unsupported files and omitted inputs must appear in the report's scope. The initial supported formats should be deliberately small and published, with representative customer export samples tested before announcing support.

The reviewer can edit an owner, reject a suggestion and record a reason. An approval remains a human action. Exports should be ordinary files that the company can attach to its existing process. Sharing an output with a colleague should require no additional Xpectra account.

**Recommended launch delivery**

Start inside one already approved customer assistant. A native package can use the provider's file and code capabilities without Xpectra operating a customer-data service. This is the proposed data flow.

```text
Xpectra release → customer-approved installation or enablement
Customer files → approved assistant environment → checks and draft report
Draft report → customer reviewer → customer's existing engineering process
Xpectra receives → purchase records and optional predefined product feedback
```

Customer files and generated reports are intended to stay within the customer's approved environment and chosen exports. The assistant provider processes them under that customer's arrangements. Package code, actions, connectors and telemetry must be inspected and tested for unintended transfers before making any statement about data handling. An external model service is not offline processing.

For the first prototype, **test a Claude skill package**. Anthropic's [skills overview](https://claude.com/docs/skills/overview) and [creation guide](https://claude.com/docs/skills/how-to) describe packages with instructions, resources and scripts running in Claude's code environment. Code execution and file creation must be enabled, and organizational controls apply. Publish the exact supported plan and settings after testing. This choice is an implementation recommendation, with no installed product or customer compatibility claim yet.

For ChatGPT, assess the current [plugin distribution and permission model](https://help.openai.com/articles/20001256). OpenAI's [GPT documentation](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts) reports standard custom GPT retirement on 11 December 2026, with specified enterprise deferrals. A new custom GPT would be an unsuitable foundation for this launch. The documented replacement still needs an actual test of files, scripts, exports and allowed distribution. Do not advertise parity before that test.

Distribution also affects maintenance. OpenAI currently limits public submission of skills-only plugins to selected publishers, and imported personal ZIP copies do not receive ongoing creator updates. A managed workspace can impose upload restrictions. Do not assume marketplace access or automatic updates. Test a permitted versioned-download path and include replacement effort in the adoption measurement. These constraints strengthen the case for validating one host first.

These capabilities were checked on 19 December 2026 and can change. Native packages create platform dependence. Xpectra can version its own code and templates but cannot guarantee that a provider preserves a model or sandbox. Evaluate updates, identify affected capabilities and suspend unsupported operations when a passing configuration is unavailable. A prior package version alone cannot roll back the provider.

**Minimal integration still involves adoption work.** A package must be permitted and enabled, the correct files must be available, and the engineer must learn the output. Qualify teams whose existing policies allow those steps. Target fewer than five minutes to prepare each real task and a first public example completed unaided. Record setup failures. Customer-specific code, new system connectors, tenant administration projects and per-account model tuning are outside the first offer.

An offline helper can handle supported calculations and structured comparisons. It may be useful as part of the product, but semantic assistance requires a model somewhere. A locally installed model would add its own hardware, distribution and support burden. A separate hosted Xpectra application is another future option if customers accept its data handling and procurement. Neither option is assumed necessary for the first experiment.

**How this earns a recurring payment**

The most credible subscription reason is repeated completed work whose quality and compatibility Xpectra maintains. A buyer should be able to point to several accepted artifacts each month, the time spent producing them and the questions still requiring engineering judgment. Model news, a prompt collection or a general leaderboard supplies weak evidence of that value.

The [competitive review](05-competitive-challenge.md) establishes a difficult baseline. [Normal](https://normal.ai/research/project-heavy-lift) demonstrates hardware agents and discusses the burden of reviewing their output. [Magenta](https://www.withmagenta.com/) advertises manufacturing workflows, integrations and easy deployment. [Trace.Space](https://www.trace.space/blog/ai-test-impact-analysis) addresses version-sensitive test impact. [RTMify](https://rtmify.io/trace) provides workbook analysis. Each can remove reasons to buy Xpectra. No source establishes an empty market or a moat based on installation convenience.

The proposed advantage must be measured. It could come from reliable handling of common exports, fewer incorrect conclusions, less reviewer effort and a repeatable handoff between disciplines. A focused evaluation corpus, source-handling software, regression history and approved customer outcomes can accumulate over time. They are work to do, with no existing moat claimed. Keep any customer contribution voluntary and limited to permitted material.

Use established models initially. This research provides no evidence that training a new foundation model is necessary. Consider fine-tuning only if a repeated, well-defined failure survives improvements to inputs, checks and workflow design, and a held-out evaluation justifies the expense with properly authorized data. Sell a separate evaluation service only after a buyer pays to repeat it following a model change. The product's own evaluations remain part of normal maintenance.

**The first commercial experiment**

Use the [ten-company plan](07-buyers-and-proof.md). Offer the two initial tasks on equivalent public cases and ask which one the buyer would use again. Compare with the team's current spreadsheet and best approved assistant workflow. Preserve scripts and templates in the incumbent baseline so the comparison reflects real alternatives.

Before real use, implement and verify the package, supported input handling, export behavior and declared data flow. The first change-review evaluation should use unseen case families and the [30% effort-reduction target](06-proof-cases.md), with separate penalties for unsupported reuse, missed conflicts, invented citations and unnecessary work. For issue disposition, add copying an inapplicable precedent or approval and falsely closing an issue as blocking errors. Label drafts consistently.

Test $99 for one team-month as a real purchase experiment. Treat the earlier $299 proposal as unvalidated. Raise or expand pricing only when repeated use demonstrates enough value and delivery costs leave a viable margin. A small cheap plan cannot fund individual engineering reviews by Xpectra staff. A broader business requires higher account value through additional useful workflows, additional teams or demonstrated higher willingness to pay.

Customer support should address product behavior through versions, public fixtures and predefined issue categories. Improve common problems in standard releases. Decline bespoke implementations that create an indefinite tuning engagement. The user can still report that a task failed without sending private engineering material.

**Credibility and decision ownership**

The public proof should show inputs, output, sources, expected decisions, evaluation protocol, failed cases and measured effort. The current [worked cases](06-proof-cases.md) are handwritten development material. No model result or customer benefit has been measured. Publish results only after performing the evaluation.

No verified count of companies helped was available. Use the [claim substantiation rules](07-buyers-and-proof.md) before publishing a count, quote or logo. Build credibility through inspectable engineering work today and confirmed customer outcomes as they occur. The company vision can be ambitious while each product claim remains specific and testable.
