import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import styles from "./plans.module.css";

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className="shell">
        <p className="eyebrow">Availability</p>
        <h2 id="access-title" className="section-title">Inspect the work today.<br />Follow the product as it develops.</h2>
        <div className={styles.plans}>
          <article>
            <div className={styles.top}><h3>Interactive examples</h3><span>Available now</span></div>
            <p className={styles.summary}>Change a fact. Inspect the source. Download the resulting review.</p>
            <ul>
              <li><Check aria-hidden />Two worked examples using fictional engineering records</li>
              <li><Check aria-hidden />Six scenarios with explicit expected decisions</li>
              <li><Check aria-hidden />Markdown reports you can edit and share</li>
            </ul>
            <Link href="/review" className="btn btn-primary">Inspect the examples <ArrowRight size={16} aria-hidden /></Link>
          </article>
          <article>
            <div className={styles.top}><h3>Team workflows</h3><span>Planned</span></div>
            <p className={styles.summary}>Maintained packages for work in your team’s approved assistant.</p>
            <ul>
              <li><Check aria-hidden />Executable checks and consistent report templates</li>
              <li><Check aria-hidden />Versioned releases with known limits and regression cases</li>
              <li><Check aria-hidden />Standard setup with published compatibility requirements</li>
            </ul>
            <a href="mailto:arush@xpectraflow.com?subject=Xpectra%20team%20workflow%20updates&body=Please%20notify%20me%20when%20Xpectra%20team%20workflows%20are%20available.%0A%0ACompany%3A%0AWork%20email%3A%0AWorkflow%20of%20interest%3A" className="btn btn-secondary">Email for product updates <ArrowUpRight size={16} aria-hidden /></a>
          </article>
        </div>
        <p className={styles.notice}>Examples are free. Team packages are not available for purchase yet. Business inquiries only, with no technical attachments.</p>
      </div>
    </section>
  );
}

const questions = [
  ["What can I use today?", "You can inspect two interactive examples, switch between six scenarios and download their expected review outputs. The records are fictional, apart from the clearly cited public supplier notice. These examples do not run an AI model or process your project files."],
  ["What will a team workflow contain?", "The planned package combines workflow instructions, scripts, source checks and editable report templates. Xpectra would maintain the package and evaluate changes to the supported assistant. The engineer would still resolve unknowns and approve decisions."],
  ["Will we need to connect our engineering systems?", "The first packages are designed around records your team already has. No live CAD, PLM or ERP connection is planned. Your organization must allow the package and its required assistant capabilities. Supported formats and setup steps will be published before release."],
  ["Does this work in Claude or ChatGPT today?", "The website examples run in your browser. The first workflow package is planned for Claude. ChatGPT support requires a separate compatibility check. No installable package is available from this site yet."],
  ["Where would our project files go?", "The proposed package would run in your approved assistant, where that provider processes the files under your organization’s settings. We intend to keep project files out of Xpectra’s systems. That behavior must be verified before release. This website has no project upload or live model connection."],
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
