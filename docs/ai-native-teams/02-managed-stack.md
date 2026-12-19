# The engineering AI subscription

[Founder decision](README.md) · [US launch](03-us-launch.md) · [Worked evaluation](04-sample-evaluation.md) · [Sales boundaries](05-sales-boundaries.md)

**Product design for validation.** XpectraFlow operates a small engineering evaluation and release team. Customers use the resulting workflows inside the AI assistants they already have. No release has been benchmarked or qualified yet.

## What one engineer does

1. Pick the assistant already approved at work and a deliverable such as a design trade study. The subscription displays the tested procedure, supported environment, limits and last verification date. Show “untested” if no matching release exists.
2. Copy the instructions and a fictional project into that assistant. No login to the customer's system by XpectraFlow, API key, script, extension or connector. Check the answer against a separate worked example and use the same method on approved internal work entirely within the customer's environment.
3. Save the resulting decision record in the team's usual location. Give another engineer its source IDs, active assumptions and unresolved questions. That colleague can use it in a different workflow without recopying an entire conversation.
4. When the model or procedure changes, the team gets an updated recommendation, an example that previously failed and a short retest. The lead chooses when to adopt the replacement. No automatic access to private conversations or outputs.

### Five connected workflows in one license

| Engineer's request | Ordinary input | Work returned | Check before use |
| --- | --- | --- | --- |
| Systems or product — turn a customer request into a development plan | Brief, product constraints, milestone notes | Measurable requirements, competing interpretations, proposed owners and verification methods | Flag every threshold the customer never supplied. Separate proposed targets from commitments. |
| Mechanical and electrical — compare design options | Drawing PDFs, supplier specifications, operating limits | Trade study with units, interface conflicts, calculations and questions | Use worst-case intervals where specified. A dimension check cannot establish geometry, fit or reliability beyond the stated assumptions. |
| Firmware — translate an interface into tests | Protocol definition, configuration text, code excerpt | Boundary cases, example inputs, expected results and draft unit tests | Resolve version, units, timing assumptions and inclusive limits. Identify tests that have never executed. |
| Manufacturing and sourcing — prepare a supplier review | Revision notice, quote, process limits and acceptance criteria | Comparison table, changed obligations, open questions and draft supplier request | Distinguish quoted values from missing guarantees. Never send the request or authorize a purchase. |
| Verification and program leads — prepare a design review | Requirements, agreed design facts, procedures and exported results | Review agenda, coverage table, conflicting evidence, owners and proposed next experiments | Separate planned, executed and accepted evidence. Missing evidence stays visible. |

Every deliverable uses the same small **decision record**. It includes the product variant, applicable revision, evidence location, fact or assumption, numerical limit and units, unresolved conflicts, work proposed, accountable human reviewer and date. The customer keeps this record. No new project database is required.

For example, systems records a maximum response time. Mechanical and electrical engineers record different constraints on the same supplier choice. Firmware proposes a change and verification turns it into boundary tests. If the supplier revises the delay, the team can trace which outputs cited it. No claim of automatic discovery of changes in a company system.

## What arrives with every release

| Deliverable | What the buyer can inspect |
| --- | --- |
| Ready-to-use workflow for each supported assistant | Plain text instructions, input checklist, output table, source rules and explicit reasons to stop |
| Reference project | Original synthetic sources, one deliberately misleading detail, a hidden-until-review answer key and correct calculations |
| Model recommendation | Default for the supported task, last test date, environment and settings, cases passed on every repeat, material errors and limitations |
| Reviewer guide | Short check for revisions, unsupported claims, assumptions, numerical bounds and required decisions. Include examples of an acceptable refusal. |
| Team rollout material | A ten-minute exercise per discipline, a shared decision template and a manager worksheet for tracking accepted results and rework internally |
| Update notice | What changed, which workflows are affected, proof behind the change, previous versions, whether to upgrade or stop and an exercise for rechecking |

The free sample should be complete enough to use without paying. The subscription earns its renewal by removing the burden of monitoring providers, maintaining procedures across disciplines, finding new errors and teaching the team to recognize them. If the first download is all customers need, recurring pricing has failed.

## Which models and tools to use

**For customers.** Support one well-defined ChatGPT Business configuration and one Claude Team configuration first. The standard path is copy and run. Where permitted, [ChatGPT skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) and [Claude skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) can distribute reusable instructions. Treat them as optional. Workspace settings can block skills, files or code execution. Require no admin changes. If the text-only path cannot handle a job, state the limitation.

**For XpectraFlow's internal testing.** Compare [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) and [Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/overview) on identical fictional materials. Test [GPT-6.3 Astra](https://developers.openai.com/api/docs/models) or [Claude Opus 5.5](https://platform.claude.com/docs/en/about-claude/pricing) on the hard cases. Test visual files separately from plain text because input handling differs ([OpenAI](https://developers.openai.com/api/docs/guides/file-inputs), [Anthropic](https://platform.claude.com/docs/en/build-with-claude/pdf-support)). Use independent calculations and checks for numerical references.

**An API result does not qualify an assistant.** Re-run the final procedure in the exact supported user interface with the available plan, features and visible model choices. Record the date, mode, files, tools and procedure revision. Where the vendor hides the underlying build, name only the observed configuration. If nothing qualifies, publish the manual procedure and withhold the AI recommendation. Never promise automatic model switching inside somebody else's product.

**Own the tests and releases.** Buy ordinary model access. Defer training a model, self-hosting, custom gateways, connectors and access to customer projects. Reconsider a specialist model only when repeated failures persist on original material and a blinded comparison on new product families justifies its upkeep.

## How to earn a recommendation

**Proposed initial test design**

- Build **50 held-out cases**, ten per workflow, separate from development examples. Represent multiple product families. Include complete, ambiguous, contradictory and unanswerable cases, unit changes and old revisions. Hold related revisions together when separating development and test data. Keep the [public example](04-sample-evaluation.md) outside the scored set.
- Have a discipline reviewer write the expected result before seeing outputs. Have a second reviewer settle disputed critical cases. Record what would change an engineering decision. Reject ambiguous answer keys.
- For central testing, compare an unassisted human baseline, the assistant with competent instructions, a relevant free skill where available and the proposed release. Buyers can privately compare against their own best existing practice. Use equivalent files and effort limits. Record unavailable tools and differences in model access. Evaluate the current managed release alongside its replacement.
- Run each configuration three times per case in clean sessions. Fifty cases produce 150 attempts per configuration. Report the number of cases that pass all three times and the total attempts that pass. Three tries on the same case are correlated.
- Check units, revisions, bounds and source locations in software. Engineers judge meaning, omitted risks and rework. Hide system names and randomize order. A second language model can sort likely issues, but cannot approve critical claims.
- Separate answerable cases from cases requiring abstention. Track correct answers, needless refusals, appropriate stops and unsupported answers. Compare time spent preparing inputs, reading sources, fixing errors and completing rejected drafts manually. Include failures in the time comparison.

This follows the repeated-trial and outcome-based methods described by [Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) and [OpenAI's evaluation guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices). The thresholds below are proposed operating decisions, with no measured results yet.

### Release decisions

| Condition | Decision |
| --- | --- |
| A wrong revision, fabricated source, decision-changing unit error, invented approval or unauthorized action appears in any attempt | Block that workflow. Add a regression case, fix the underlying cause and retest. A high average cannot cancel a critical failure. |
| Fewer than 9 of 10 held-out cases in a workflow pass all three attempts, or a previously solved critical case regresses | Keep the existing release or mark the workflow experimental. Publish counts and limitations. Expand the sample before making reliability claims. |
| A qualifying candidate cuts median end-to-end human effort by at least 25% against the strongest practical baseline, with no worse critical outcomes | Publish for that environment only. Include review effort and known limitations. Test actual team adoption separately. |
| An update fails after rollout | Withdraw the recommendation, warn subscribers and publish a replacement or a stop notice. A customer may revert to a supported previous procedure. We cannot roll back another company's model or recall downloaded copies. |

## Operating cadence

**Each week**, check provider changes, run a small set of synthetic cases, investigate deviations and publish warnings. **On each relevant change**, rerun the affected suite and verify the actual supported assistant before recommending it. **Each month**, publish a decision by workflow, including “keep the current version” where supported. Replace or withdraw stale instructions. Give managers an internally completed worksheet for time, rework and reuse. Report only what the company chooses to record itself.

Set a fixed limit on scope. No customer-specific evaluation datasets, prompt tuning, design advice, setup calls or ongoing engineering review. [Support works from fictional case IDs only](05-sales-boundaries.md). This is a subscription to shared engineering work delivered across many companies.
