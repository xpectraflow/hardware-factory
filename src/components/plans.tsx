import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import styles from "./plans.module.css";

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className="shell">
        <p className="eyebrow">Availability</p>
        <h2 id="access-title" className="section-title">Start with an example.<br />Bring us a hardware task.</h2>
        <div className={styles.plans}>
          <article>
            <div className={styles.top}><h3>Interactive examples</h3><span>Available now</span></div>
            <p className={styles.summary}>Compare test runs, review a supplier change or check a recurring issue against its current limit.</p>
            <ul>
              <li><Check aria-hidden />Three worked examples with fictional hardware records</li>
              <li><Check aria-hidden />Nine scenarios with expected conclusions</li>
              <li><Check aria-hidden />Downloadable reports with the supporting records and open questions</li>
            </ul>
            <Link href="/review" className="btn btn-primary">Inspect the examples <ArrowRight size={16} aria-hidden /></Link>
          </article>
          <article>
            <div className={styles.top}><h3>Hardware development tools</h3><span>Planned</span></div>
            <p className={styles.summary}>We’re building tools to review board notes, part changes and test results before the next build.</p>
            <ul>
              <li><Check aria-hidden />Bring-up notes: what was checked, observed and still needs testing</li>
              <li><Check aria-hidden />Change reviews: affected parts, prior results and questions about retesting</li>
              <li><Check aria-hidden />Test reports: setup, results, source references and open questions</li>
            </ul>
            <a href="mailto:arush@xpectraflow.com?subject=Discuss%20a%20recurring%20engineering%20task&body=Company%3A%0ATeam%20role%3A%0AType%20of%20task%20we%20repeat%3A%0A%0ABusiness%20information%20only.%20Please%20do%20not%20attach%20technical%20files." className="btn btn-secondary">Discuss an engineering task <ArrowUpRight size={16} aria-hidden /></a>
          </article>
        </div>
        <p className={styles.notice}>The examples are free. The product is in development and is not available for purchase. Email business information only, without technical attachments.</p>
      </div>
    </section>
  );
}

const questions = [
  ["What can I use today?", "Three interactive examples cover test-run comparison, a supplier change and a recurring issue. Switch between nine scenarios and download their expected reports. The records are fictional, except for the cited public supplier notice. The examples do not run an AI model or accept project uploads."],
  ["What records would the planned tools use?", "Depending on the task: board and firmware revisions, bring-up measurements, a bill of materials, a supplier notice, or exported test logs with setup and acceptance criteria. Fixture, calibration and sample-rate records help establish whether test results can be compared. Supported formats are still being defined."],
  ["What would AI do, and what would scripts do?", "In the planned design, scripts would perform explicit checks, such as unit conversion and comparison against supplied limits. AI would draft bring-up notes, change and retest reviews, and test reports with references to the source records. An engineer would verify the calculations, assumptions and proposed next steps before acting."],
  ["We already use Python, MATLAB or LabVIEW. Would this replace them?", "Keep your existing measurement and analysis tools. The planned starting point is their exported results and the records needed to interpret them, such as board revision, firmware image and fixture setup. File formats and integrations are not yet established."],
  ["Can I install it in my team’s assistant?", "The product is still in development. Delivery through a team’s approved assistant is planned; compatibility and setup still need testing. The browser examples are available now, but there is no installable product or live AI service on this site."],
  ["Where would our project files go?", "This website has no project upload or live model connection. Under the proposed delivery model, your approved assistant’s provider would process project files under your organization’s settings. Data handling, permissions, scripts and external connections must be verified before release. Please email business information only, without technical attachments."],
  ["Who is the product being built for?", "US civilian commercial hardware teams, from product engineering through manufacturing and validation. Xpectra operates from India. The initial service excludes defense, aerospace, controlled and mixed-use programs."],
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
