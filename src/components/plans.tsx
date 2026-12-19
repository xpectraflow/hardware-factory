import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { EarlyAccess } from "./early-access";
import styles from "./plans.module.css";

const terms = [
  ["2 business days", "from your records to a review draft"],
  ["NDA first", "before any file changes hands"],
  ["No cost", "for design partners"],
];

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className={`shell ${styles.access}`}>
        <div className={styles.offer}>
          <p className="eyebrow">Early access</p>
          <h2 id="access-title" className="section-title">Send us the review you repeat.</h2>
          <p className={`section-copy ${styles.summary}`}>Design partners get one real review drafted from records they’re cleared to share.</p>
          <dl className={styles.terms}>
            {terms.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
          </dl>
          <p className={styles.notice}>US civilian commercial teams. Calls in US hours. <Link href="/about#team">Meet the founder <ArrowRight size={14} aria-hidden /></Link></p>
        </div>
        <EarlyAccess />
      </div>
    </section>
  );
}

const questions = [
  ["What works today?", "Three worked examples you can run in ChatGPT or Claude, with downloadable drafts. Design partners get a review drafted from their own records."],
  ["What will the product be?", "A workflow package for your approved assistant: ECO reviews, test comparisons and issue dispositions. Your engineer signs off."],
  ["Replace our bench tools?", "No. Keep your CAD, DAQ, PLM and scripts. We work from exports: BOMs, test CSVs, supplier notices and issues."],
  ["Where would files go?", "Examples run in your browser. Design-partner records are exchanged under NDA and used only for your review."],
  ["Which teams?", "US civilian commercial hardware teams. Defense, aerospace and controlled programs are out of scope. Built in India; calls in US hours."],
];

export function Questions() {
  return (
    <section id="faq" className={`section ${styles.faq}`} aria-labelledby="faq-title">
      <div className={`shell ${styles.questions}`}>
        <div><p className="eyebrow">FAQ</p><h2 id="faq-title" className="section-title">Before you start.</h2><Link className={styles.faqLink} href="/about#data-handling">Setup and data handling <ArrowRight size={15} aria-hidden /></Link></div>
        <div>{questions.map(([question, answer]) => (
          <details key={question} className="disclosure"><summary>{question}<Plus size={19} aria-hidden /></summary><p>{answer}</p></details>
        ))}</div>
      </div>
    </section>
  );
}
