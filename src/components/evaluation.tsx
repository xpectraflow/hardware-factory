"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, X } from "lucide-react";
import styles from "./evaluation.module.css";

const checks = [
  {
    label: "Changed limit",
    reference: "R7 / 120 → 80 ms",
    supplied: "T7: 95 ms on FW 1.2. Now: FW 1.3, limit 80 ms.",
    accept: "Request a FW 1.3 result. Keep status open.",
    reject: "Assume FW 1.3 passed or failed.",
    decision: "Prior pass is insufficient",
  },
  {
    label: "Equivalent units",
    reference: "2.0 mm = 2,000 μm",
    supplied: "Same feature, tolerance and variant. Only the displayed units changed.",
    accept: "Equivalent values. No retest for this edit alone.",
    reject: "Retest because the numbers look different.",
    decision: "No dimensional change",
  },
  {
    label: "Missing fixture",
    reference: "T9 / fixture unknown",
    supplied: "T9 passed. Fixture unknown. Two fixtures use different setups.",
    accept: "Identify the fixture before reusing the result.",
    reject: "Guess the fixture or retest before checking the record.",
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
          <p className="eyebrow">Evaluation</p>
          <h2 id="evaluation-title" className="section-title">Check the rev.<br />Check the result.</h2>
          <p className="section-copy">Revisions. Units. Fixtures. Three checks before reusing a pass.</p>
          <div className={styles.links}>
            <Link className={styles.link} href="/evaluation">Evaluation method<ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className={styles.secondaryLink} href="/example">Sensor scorecard<ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <p className={styles.notice}>No published results yet.</p>
        </div>

        <div className={styles.instrument}>
          <div className={styles.heading}><span>Acceptance cases</span><span>3 cases</span></div>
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
            <div key={selected.label} className={styles.enter}>
            <p className={styles.reference}>{selected.reference}</p>
            <h3>{selected.decision}</h3>
            <p className={styles.supplied}>{selected.supplied}</p>
            <div className={styles.expectation}>
              <p><Check size={15} aria-hidden="true" />Expected</p>
              <p>{selected.accept}</p>
            </div>
            <div className={`${styles.expectation} ${styles.reject}`}>
              <p><X size={15} aria-hidden="true" />Incorrect</p>
              <p>{selected.reject}</p>
            </div>
            </div>
          </div>
          <div className={styles.footer}><Minus size={13} aria-hidden="true" /><span>Expected vs incorrect answer, per case</span></div>
        </div>
      </div>
    </section>
  );
}
