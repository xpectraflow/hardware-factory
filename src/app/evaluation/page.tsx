import Link from "next/link";
import { ArrowRight, Check, FileCheck2, X } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, pageMetadata, website, evaluation as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

const cases = [
  { number: "01", title: "Inputs still match", body: "Same rev, load cases, limits and build. The earlier result can support the review.", avoid: "Avoid needless re-analysis and retests." },
  { number: "02", title: "Rev or requirement changed", body: "A new rev, load case, limit or supplier part changes what an old result proves.", avoid: "Avoid carrying a stale pass." },
  { number: "03", title: "Record is incomplete", body: "Load case, lot, spec rev or build missing. Name the gap and the open decision.", avoid: "Avoid guessing." },
];

const baselines = [
  ["Your current process", "Spreadsheets, CAD and solver checks, Python or MATLAB scripts."],
  ["A skilled assistant user", "The same approved model, saved prompts and tools."],
  ["Rules without AI", "The same checks on the same records."],
  ["Xpectra", "The same records, drafted for a second engineer to review."],
];

const hardFails = [
  "Guessed value or wrong unit",
  "Result reused on the wrong rev",
  "Invented or unsupported citation",
  "Old MRB disposition copied to a new NCR",
  "Unrelated work reopened",
  "Draft presented as an approval",
];

const published = [
  "Inputs, case families and expected decisions.",
  "Model, workflow version, settings and run date.",
  "Every attempt, failure and deferral.",
  "Error counts with denominators, and total effort.",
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
            <p className={styles.lead}>Prep, draft, review, rework. We count every person-minute until a reviewer accepts the work.</p>
            <Link href="/review" className="btn btn-primary">Inspect an example <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <aside className={styles.status} aria-label="Current evaluation status">
            <FileCheck2 size={25} strokeWidth={1.5} aria-hidden="true" />
            <p className={styles.statusLabel}>Current status</p>
            <h2>Results pending.</h2>
            <p>No benchmark published yet. The examples show expected decisions on supplied records.</p>
          </aside>
        </header>

        <section className={styles.section} aria-labelledby="cases-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Test cases</p>
            <h2 id="cases-title">Three cases a workflow must get right.</h2>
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
          <p className={styles.note}>Answering “unknown” to everything fails too.</p>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="comparison-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Baselines</p>
            <h2 id="comparison-title">Beat your strongest process.</h2>
            <p>Same records, same calculator, unseen cases.</p>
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

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="fails-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Hard fails</p>
            <h2 id="fails-title">A high score can’t hide these.</h2>
            <p>Any one fails the case.</p>
          </div>
          <ul className={styles.fails}>
            {hardFails.map(item => <li key={item}><X size={15} aria-hidden="true" />{item}</li>)}
          </ul>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="publish-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">When we publish</p>
            <h2 id="publish-title">Enough detail to challenge us.</h2>
          </div>
          <ul className={styles.publication}>
            {published.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
          </ul>
        </section>

        <div className={styles.next}>
          <div><p className="eyebrow">Try it today</p><h2>Start with the supplied records.</h2></div>
          <div className={styles.actions}>
            <Link href="/review" className="btn btn-primary">Worked examples <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/example" className={styles.textLink}>Sensor trade study <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </main>
  );
}
