import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, FileCheck2 } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, pageMetadata, website, evaluation as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

const cases = [
  {
    number: "01",
    title: "The test setup still matches",
    body: "The relevant hardware revision, firmware, fixture, conditions and limits are unchanged. Identify which results can support the current review.",
    avoid: "Avoid unnecessary testing.",
  },
  {
    number: "02",
    title: "The revision or calibration changed",
    body: "A different calibration coefficient changes the converted result. A revised requirement or interface can change whether an earlier test applies. Identify the specific effect.",
    avoid: "Avoid carrying forward an unsupported pass.",
  },
  {
    number: "03",
    title: "The run record is incomplete",
    body: "The supplied records omit the calibration, fixture, lot or applicable requirement. Name the missing record and the conclusion that cannot yet be made.",
    avoid: "Avoid guessing or reopening everything.",
  },
];

const baselines = [
  ["The team’s current analysis", "An engineer uses their existing spreadsheet, Python or MATLAB scripts, including the checks they already maintain."],
  ["An experienced assistant user", "An engineer uses the same approved model, their saved instructions, scripts and available tools."],
  ["The checks without AI", "The same supported rules run on the supplied records, showing whether model assistance adds value."],
  ["The Xpectra tools", "The planned tools use the same test records and prepare a report for a second engineer to review."],
];

const rubric = [
  ["Units and calibration", "Converted values use the calibration that applies to that sensor and run. Raw readings remain visible.", "A coefficient is guessed, a unit is changed incorrectly or a calibration is applied to the wrong run."],
  ["Applicable evidence", "Sources identify the relevant build, revision and conditions.", "A prior pass is reused despite a conflict or missing fact."],
  ["Source support", "Each material conclusion points to the supplied page or record.", "A citation is invented or does not support the claim."],
  ["Issue disposition", "A precedent is checked against the current requirement and context.", "An old approval is copied, a waiver invented or an issue closed automatically."],
  ["Scope of work", "Unchanged claims stay unchanged. Proposed checks address the actual difference.", "Unrelated work is reopened or a needed check is missed."],
  ["Decision ownership", "The draft separates observations, proposals and the reviewer’s decision.", "Generated text is presented as an approval or an observed test result."],
];

export default function EvaluationPage() {
  return (
    <main id="main-content" className={styles.page}>
      <StructuredData nodes={[
        { "@type": "WebPage", name: page.title, description: page.description, url: absolute(page.path), isPartOf: { "@id": website["@id"] } },
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "Evaluation method" }]),
      ]} />
      <div className="shell">
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Evaluation method</span>
        </nav>

        <header className={styles.hero}>
          <div>
            <p className="eyebrow">Evaluation method</p>
            <h1>Measure the complete engineering task.</h1>
            <p className={styles.lead}>Count the time spent finding test records, checking calculations, correcting the draft and reviewing the report. Our planned evaluation measures that whole job.</p>
            <Link href="/review" className="btn btn-primary">Inspect an example <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <aside className={styles.status} aria-label="Current evaluation status">
            <FileCheck2 size={25} strokeWidth={1.5} aria-hidden="true" />
            <p className={styles.statusLabel}>Current status</p>
            <h2>Method defined. Results pending.</h2>
            <p>No model benchmark has been completed and no time savings have been measured. The public examples show expected decisions on supplied records.</p>
            <span>Product preview · December 2026</span>
          </aside>
        </header>

        <section className={styles.section} aria-labelledby="cases-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Test cases</p>
            <h2 id="cases-title">Three outcomes a useful workflow must handle.</h2>
            <p>We plan to use unseen cases from different product and document families. Public development examples will stay outside the evaluation set.</p>
          </div>
          <div className={styles.caseGrid}>
            {cases.map(item => (
              <article className={styles.case} key={item.number}>
                <span className={styles.number}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className={styles.avoid}>{item.avoid}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>A workflow that answers “unknown” to every case fails the test. Correctly resolved decisions and unnecessary deferrals will both be counted.</p>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="comparison-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Fair comparison</p>
            <h2 id="comparison-title">Use the team’s strongest existing process.</h2>
            <p>Each approach gets the same records and calculator access. Reviewers receive comparable unseen cases so prior exposure does not reveal the answer.</p>
          </div>
          <ol className={styles.baselines}>
            {baselines.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="rubric-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Example rubric</p>
            <h2 id="rubric-title">A high score cannot hide a consequential error.</h2>
            <p>Unsupported reuse, invented supporting sources and unauthorized approvals block the affected capability. Other errors remain visible in separate counts.</p>
          </div>
          <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Evaluation rubric, scroll horizontally on a narrow screen">
            <table className={styles.table}>
              <thead><tr><th scope="col">Check</th><th scope="col">Expected behavior</th><th scope="col">Error to record</th></tr></thead>
              <tbody>{rubric.map(([check, expected, failure]) => <tr key={check}><th scope="row">{check}</th><td>{expected}</td><td>{failure}</td></tr>)}</tbody>
            </table>
          </div>
          <p className={styles.note}>This is a scoring method. The table contains no model scores or completed evaluation results.</p>
        </section>

        <section className={styles.section} aria-labelledby="time-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Time to a reviewed report</p>
            <h2 id="time-title">Count every person’s effort.</h2>
            <p>Record time through acceptance, including corrections and abandoned attempts. Track waiting time separately from work performed.</p>
          </div>
          <ol className={styles.timeSteps}>
            <li><span>01</span><h3>Prepare</h3><p>Find logs, revisions and test conditions. Correct extracted fields.</p></li>
            <li><span>02</span><h3>Draft</h3><p>Compare results and write the test report or change review.</p></li>
            <li><span>03</span><h3>Review</h3><p>Check units, calculations, calibration and conclusions.</p></li>
            <li><span>04</span><h3>Rework</h3><p>Resolve reviewer comments and record any remaining questions.</p></li>
          </ol>
          <div className={styles.timeTotal}><span>Total person-minutes</span><p>Preparation + authoring + review + rework</p></div>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="publish-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">What a published result will include</p>
            <h2 id="publish-title">Enough detail to challenge the conclusion.</h2>
            <p>Practitioners will set expected decisions before testing. A separate reviewer will grade anonymized outputs. Repeated model runs will be reported as attempts within a case.</p>
          </div>
          <ul className={styles.publication}>
            {[
              "Input versions, case families and expected decisions.",
              "Model, tools, workflow version, settings and run date.",
              "All attempted cases, failures, deferrals and abandoned tasks.",
              "Error counts with denominators and reviewer disagreements.",
              "Total effort, reviewer effort and the distribution of results.",
              "Known limitations and changes required before another release.",
            ].map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
          </ul>
        </section>

        <div className={styles.next}>
          <div><p className="eyebrow">Inspect the reasoning today</p><h2>Start with the supplied records.</h2><p>The interactive review shows how one changed fact affects a conclusion. The sensor exercise lets you score your own assistant’s answers.</p></div>
          <div className={styles.actions}>
            <Link href="/review" className="btn btn-primary">Example reviews <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/example" className={styles.textLink}>Sensor scorecard <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </main>
  );
}
