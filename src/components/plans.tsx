import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import styles from "./plans.module.css";

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className="shell">
        <p className="eyebrow">Availability</p>
        <h2 id="access-title" className="section-title">Inspect an example.<br />Discuss a task your team repeats.</h2>
        <div className={styles.plans}>
          <article>
            <div className={styles.top}><h3>Interactive examples</h3><span>Available now</span></div>
            <p className={styles.summary}>Compare test runs, review a change or check an issue against the current requirement.</p>
            <ul>
              <li><Check aria-hidden />Three worked examples using fictional engineering records</li>
              <li><Check aria-hidden />Nine scenarios with explicit expected conclusions</li>
              <li><Check aria-hidden />Markdown reports you can edit and share</li>
            </ul>
            <Link href="/review" className="btn btn-primary">Inspect the examples <ArrowRight size={16} aria-hidden /></Link>
          </article>
          <article>
            <div className={styles.top}><h3>Engineering reports and reviews</h3><span>Planned</span></div>
            <p className={styles.summary}>Use records from your existing tools to prepare a report an engineer can check.</p>
            <ul>
              <li><Check aria-hidden />Inputs such as exported logs, test setup, revisions and acceptance criteria</li>
              <li><Check aria-hidden />Comparisons that account for units, calibration and sample rates</li>
              <li><Check aria-hidden />Editable reports with source references and unresolved items</li>
            </ul>
            <a href="mailto:arush@xpectraflow.com?subject=Discuss%20a%20recurring%20engineering%20task&body=Company%3A%0ATeam%20role%3A%0AType%20of%20task%20we%20repeat%3A%0A%0ABusiness%20information%20only.%20Please%20do%20not%20attach%20technical%20files." className="btn btn-secondary">Discuss an engineering task <ArrowUpRight size={16} aria-hidden /></a>
          </article>
        </div>
        <p className={styles.notice}>Examples are free. The product is in development and is not available for purchase. Contact us with business information only, without technical attachments.</p>
      </div>
    </section>
  );
}

const questions = [
  ["What can I use today?", "You can inspect three interactive examples, switch between nine scenarios and download their expected reports. They cover a test comparison, an engineering change and a recurring issue. The records are fictional, apart from the clearly cited public supplier notice. These examples do not run an AI model or process your project files."],
  ["What would we supply for a test report?", "The planned product would use exported logs, the test setup, hardware and firmware revisions, calibration information, sample rates and acceptance criteria. Earlier runs would provide a comparison where the conditions allow it. Missing or incompatible records would need to remain visible in the report. Supported formats are still to be established."],
  ["What would the AI do, and what would scripts do?", "In the planned design, scripts and calculations perform explicit checks, such as unit conversion, calibration status and comparison against supplied limits. The model drafts the report narrative with references to those results and the supplied records. An engineer checks the calculations, assumptions and conclusions, then resolves open items and approves the report."],
  ["We already use Python, MATLAB or LabVIEW. Would this replace them?", "Your analysis scripts and data acquisition tools would stay in place. The intended starting point is their exported results and test records. If your existing process already produces a clear, reviewable report, we have not established that adding Xpectra would improve it. No live integrations are promised."],
  ["Does this work in Claude or ChatGPT today?", "The website examples run in your browser. Product delivery through a team’s approved assistant is planned, and assistant compatibility still needs testing. No installable product is available from this site yet. We have not completed a model benchmark or measured customer time savings."],
  ["Where would our project files go?", "This website has no project upload or live model connection. Under the proposed delivery model, your approved assistant’s provider would process project files under your organization’s settings. Permissions, script behavior, external connections and data handling must be verified before release."],
  ["Who is the product being built for?", "US civilian commercial hardware teams working across product engineering, manufacturing and validation. We operate from India. The initial service excludes defense, aerospace, controlled and mixed-use programs. Contact us with business information only."],
];

export function Questions() {
  return (
    <section id="faq" className={`section ${styles.faq}`} aria-labelledby="faq-title">
      <div className={`shell ${styles.questions}`}>
        <div><p className="eyebrow">Before you start</p><h2 id="faq-title" className="section-title">Practical questions.</h2></div>
        <div>{questions.map(([question, answer]) => (
          <details key={question}><summary>{question}<Plus size={19} aria-hidden /></summary><p>{answer}</p></details>
        ))}</div>
      </div>
    </section>
  );
}
