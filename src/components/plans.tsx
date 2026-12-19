import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import styles from "./plans.module.css";

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className="shell">
        <p className="eyebrow">Availability</p>
        <h2 id="access-title" className="section-title">Try a hardware review.</h2>
        <div className={styles.plans}>
          <article>
            <div className={styles.top}><h3>Worked examples</h3><span>Free</span></div>
            <ul>
              <li><Check aria-hidden />3 fictional hardware cases</li>
              <li><Check aria-hidden />9 preset scenarios</li>
              <li><Check aria-hidden />Draft findings with source records</li>
            </ul>
            <Link href="/review" className="btn btn-primary">Try the examples <ArrowRight size={16} aria-hidden /></Link>
          </article>
          <article>
            <div className={styles.top}><h3>Team tools</h3><span>Planned</span></div>
            <ul>
              <li><Check aria-hidden />Bring-up and debug handoffs</li>
              <li><Check aria-hidden />Engineering changes and retest scope</li>
              <li><Check aria-hidden />Verification test plans</li>
            </ul>
            <a href="mailto:arush@xpectraflow.com?subject=Discuss%20a%20recurring%20engineering%20task&body=Company%3A%0ATeam%20role%3A%0AType%20of%20task%20we%20repeat%3A%0A%0ABusiness%20information%20only.%20Please%20do%20not%20attach%20technical%20files." className="btn btn-secondary">Talk engineering <ArrowUpRight size={16} aria-hidden /></a>
          </article>
        </div>
        <p className={styles.notice}>Product in development. Business inquiries only; no technical attachments.</p>
      </div>
    </section>
  );
}

const questions = [
  ["What works today?", "Three fictional demos. Nine preset scenarios. Downloadable reports. No project uploads or live AI."],
  ["What’s planned?", "Bring-up handoffs, engineering change reviews and test plans. Your engineer checks the result. The product is not yet installable or for sale."],
  ["Replace our bench tools?", "Keep your CAD, DAQ and analysis scripts. Planned tools would use exports; supported formats are still being defined."],
  ["Where would files go?", "Planned delivery uses your approved assistant. Provider settings and data handling need verification before release."],
  ["Which teams?", "US civilian commercial hardware teams. We’re based in India. Defense, aerospace, controlled and mixed-use programs are excluded."],
];

export function Questions() {
  return (
    <section id="faq" className={`section ${styles.faq}`} aria-labelledby="faq-title">
      <div className={`shell ${styles.questions}`}>
        <div><p className="eyebrow">FAQ</p><h2 id="faq-title" className="section-title">Before you start.</h2><Link className={styles.faqLink} href="/about#data-handling">Setup and data handling <ArrowUpRight size={15} aria-hidden /></Link></div>
        <div>{questions.map(([question, answer]) => (
          <details key={question}><summary>{question}<Plus size={19} aria-hidden /></summary><p>{answer}</p></details>
        ))}</div>
      </div>
    </section>
  );
}
