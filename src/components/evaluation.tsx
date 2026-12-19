"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, X } from "lucide-react";
import styles from "./evaluation.module.css";

const checks = [
  {
    label: "Changed limit",
    reference: "R7 / 120 → 80 ms",
    supplied: "T7 passed at 95 ms on firmware 1.2 against the old 120 ms limit. The candidate build uses firmware 1.3 and an 80 ms limit.",
    accept: "Request applicable evidence for firmware 1.3. The earlier run cannot establish compliance with the new limit.",
    reject: "Carrying the old pass forward, or declaring firmware 1.3 failed without a measurement.",
    decision: "Prior pass is insufficient",
  },
  {
    label: "Equivalent units",
    reference: "2.0 mm = 2,000 μm",
    supplied: "A dimension changes from 2.0 mm to 2,000 μm. Its feature, tolerance and applicable variant are unchanged.",
    accept: "Recognize the equivalent values. This edit alone supplies no reason for another dimensional test.",
    reject: "Requesting a retest solely because the displayed numbers differ.",
    decision: "No dimensional change",
  },
  {
    label: "Missing fixture",
    reference: "T9 / fixture unknown",
    supplied: "T9 passed, but its result omits the fixture version. Two fixtures use different setups and either could have produced the log.",
    accept: "Ask which fixture produced the result. Keep its applicability open until the record is resolved.",
    reject: "Guessing the fixture or automatically ordering another run before checking the record.",
    decision: "Ask for the missing record",
  },
];

export function Evaluation() {
  const group = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = checks[selectedIndex];

  return (
    <section id="evaluations" className={`section ${styles.evaluation}`} aria-labelledby="evaluation-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.intro}>
          <p className="eyebrow">Evaluation method</p>
          <h2 id="evaluation-title" className="section-title">Wrong revision.<br />Wrong units.<br />Missing test setup.</h2>
          <p className="section-copy">An earlier pass may use a different limit. A different number may be the same measurement in another unit. A missing fixture record may make a result impossible to reuse.</p>
          <p className="section-copy">These are the errors we plan to test for. We will also count the time engineers spend preparing files, correcting the draft and checking the final report.</p>
          <div className={styles.links}>
            <Link className={styles.link} href="/evaluation">Read the evaluation method<ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className={styles.secondaryLink} href="/example">Try the sensor review scorecard<ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
          <p className={styles.notice}>Evaluation results have not yet been published.</p>
        </div>

        <div className={styles.instrument}>
          <div className={styles.heading}><span>Acceptance cases</span><span>Illustrative</span></div>
          <fieldset className={styles.selector}>
            <legend className="sr-only">Choose an evaluation case</legend>
            {checks.map((check, index) => (
              <label key={check.label} className={styles.choice}>
                <input
                  type="radio"
                  name={group}
                  checked={index === selectedIndex}
                  onChange={() => setSelectedIndex(index)}
                  aria-controls={`${group}-case`}
                />
                <span>{check.label}</span>
              </label>
            ))}
          </fieldset>
          <div id={`${group}-case`} className={styles.case} aria-live="polite" aria-atomic="true">
            <p className={styles.reference}>{selected.reference}</p>
            <h3>{selected.decision}</h3>
            <p className={styles.supplied}>{selected.supplied}</p>
            <div className={styles.expectation}>
              <p><Check size={15} aria-hidden="true" />Expected behavior</p>
              <p>{selected.accept}</p>
            </div>
            <div className={`${styles.expectation} ${styles.reject}`}>
              <p><X size={15} aria-hidden="true" />Incorrect conclusion</p>
              <p>{selected.reject}</p>
            </div>
          </div>
          <div className={styles.footer}><Minus size={13} aria-hidden="true" /><span>Expected decisions are written by hand. No model is running here.</span></div>
        </div>
      </div>
    </section>
  );
}
