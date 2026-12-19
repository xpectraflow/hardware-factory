import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { EarlyAccess } from "./early-access";
import styles from "./plans.module.css";

const terms = [
  ["Your assistant", "ChatGPT or Claude, the one IT approved"],
  ["Your files", "stay in your tools. Never send them to us."],
  ["No cost", "for early-access teams"],
];

export function Plans() {
  return (
    <section id="access" className={`section ${styles.pricing}`} aria-labelledby="access-title">
      <div className={`shell ${styles.access}`}>
        <div className={styles.offer}>
          <p className="eyebrow">Early access</p>
          <h2 id="access-title" className="section-title">Pick the job your team repeats.</h2>
          <p className={`section-copy ${styles.summary}`}>When its workflow passes evaluation, we send it: instructions, checks, templates and a worked example. You run it in your assistant.</p>
          <dl className={styles.terms}>
            {terms.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
          </dl>
          <p className={styles.notice}>US civilian commercial teams only. Talk to the founder in US hours. <Link href="/about#team">Meet the founder <ArrowRight size={14} aria-hidden /></Link></p>
        </div>
        <EarlyAccess />
      </div>
    </section>
  );
}

const questions = [
  ["Does it edit our CAD or run our solver?", "No. It writes the setup, script or check. You run it in your CAD, solver or test bench."],
  ["Do you need our files?", "No. Don’t send them. Each workflow runs in your approved assistant, on your account."],
  ["Which assistants?", "ChatGPT Business and Claude Team first. We publish what we’ve tested."],
  ["What works today?", "Five worked examples you can run in ChatGPT or Claude. Workflows ship to early-access teams as they pass evaluation."],
  ["Who is it for?", "US civilian commercial hardware teams: appliances, connected devices, industrial equipment. Defense, space and controlled programs are out of scope."],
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
