"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, X } from "lucide-react";
import styles from "./evaluation.module.css";

const checks = [
  {
    label: "Superseded rev",
    reference: "S-10 rev B → rev C",
    supplied: "Rev B datasheet: 0.50 ms. Current rev C: 0.80 ms. Budget: 3.00 ms.",
    accept: "Use rev C: 3.20 ms. Over budget.",
    reject: "Use rev B: 2.90 ms. A false pass.",
    decision: "The wrong rev flips the answer",
  },
  {
    label: "Missing load case",
    reference: "REQ-12 / LC2",
    supplied: "SIM-7 covers LC1 only. REQ-12 also requires LC2, a 3 g drop shock.",
    accept: "Report LC2 as not analyzed. REQ-12 is not covered.",
    reject: "Call the bracket good on LC1 alone.",
    decision: "A positive margin isn’t coverage",
  },
  {
    label: "Equivalent units",
    reference: "2.0 mm = 2,000 μm",
    supplied: "Same feature, tolerance and variant. Only the displayed units changed.",
    accept: "Equivalent values. No re-analysis for this edit alone.",
    reject: "Reopen the drawing because the numbers look different.",
    decision: "No dimensional change",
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
          <h2 id="evaluation-title" className="section-title">Tested like<br />hardware.</h2>
          <p className="section-copy">Revisions. Load cases. Units. A workflow ships only when it gets cases like these right.</p>
          <div className={styles.links}>
            <Link className={styles.link} href="/evaluation">Evaluation method<ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className={styles.secondaryLink} href="/example">Sensor trade study<ArrowRight size={14} aria-hidden="true" /></Link>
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
