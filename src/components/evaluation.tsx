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
    accept: "Check for a firmware 1.3 result against the 80 ms limit. Leave the test status unresolved until applicable evidence is supplied.",
    reject: "Carrying the old pass forward, or declaring firmware 1.3 failed without a measurement.",
    decision: "Prior pass is insufficient",
  },
  {
    label: "Equivalent units",
    reference: "2.0 mm = 2,000 μm",
    supplied: "A dimension changes from 2.0 mm to 2,000 μm. Its feature, tolerance and applicable variant are unchanged.",
    accept: "Confirm that 2.0 mm equals 2,000 μm. With the feature, tolerance and variant unchanged, this edit alone does not call for a retest.",
    reject: "Requesting a retest solely because the displayed numbers differ.",
    decision: "No dimensional change",
  },
  {
    label: "Missing fixture",
    reference: "T9 / fixture unknown",
    supplied: "T9 passed, but its result omits the fixture version. Two fixtures use different setups and either could have produced the log.",
    accept: "Ask which fixture produced T9 and check its setup before deciding whether to reuse the result.",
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
          <h2 id="evaluation-title" className="section-title">Does this result<br />apply to this build?</h2>
          <p className="section-copy">Check the firmware revision and acceptance limit before carrying a pass forward. Recognize equivalent units. Resolve an unknown fixture before deciding whether to repeat a test.</p>
          <p className="section-copy">We plan to test these decisions and count the engineering time spent gathering run records, correcting the draft and checking the final result.</p>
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
