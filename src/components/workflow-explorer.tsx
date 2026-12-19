"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, UserRound } from "lucide-react";
import styles from "./workflow-explorer.module.css";

const examples = [
  {
    name: "Test run comparison",
    question: "Can these two runs be compared?",
    inputs: [
      ["Baseline run", "RUN-41 records 2.0 V, converted to 20 kPa with CAL-A.", "RUN-41 · CAL-A"],
      ["Latest run", "RUN-42 records 2.2 V. Its calibration record is missing.", "RUN-42"],
      ["Test setup", "The run records identify the hardware, firmware and matched test conditions.", "CONFIG-41-42"],
    ],
    document: "Test comparison report",
    documentId: "RUN-41 / RUN-42 · DRAFT",
    status: "Calibration missing",
    finding: "Confirm the calibration before comparing pressure.",
    explanation: "The voltage changed from 2.0 V to 2.2 V. Without the calibration that applies to RUN-42, the report cannot calculate its pressure or the pressure difference.",
    action: "The test engineer supplies the applicable calibration record, checks the conversion and reviews the comparison.",
    retained: "The original voltage readings remain in the report. A difference between runs does not establish a root cause.",
    href: "/review#test-comparison",
    link: "Inspect the test comparison",
  },
  {
    name: "Engineering change review",
    question: "Does the old test cover the new build?",
    inputs: [
      ["Supplier change", "The connector housing geometry changed.", "PCN-26-268781"],
      ["Previous test", "T3 passed on the original housing.", "TEST-16 · row 3"],
      ["Current build", "B17 uses the same part number. Its lot is unknown.", "RCV-17 · line 3"],
      ["Separate display check", "T8 passed in simulation. The UI build, inputs, environment and criterion are unchanged.", "TEST-16 · row 8; PLAN-4"],
    ],
    document: "Change review attachment",
    documentId: "ECO-17 / DRAFT",
    status: "Evidence incomplete",
    finding: "Confirm the lot before reusing the seating result.",
    explanation: "The earlier pass covers the original housing. A matching part number does not identify which geometry B17 received.",
    action: "Receiving obtains the lot record. The hardware reviewer decides whether T3 can be reused or needs further evidence.",
    retained: "The unrelated display simulation remains a reuse candidate.",
    href: "/review#change-review",
    link: "Inspect the change review",
  },
  {
    name: "Recurring issue disposition",
    question: "Does the earlier approval apply this time?",
    inputs: [
      ["Current issue", "The decorative label is offset by 1.4 mm on B17.", "ISSUE-58"],
      ["Previous approval", "B16 was accepted against a 2.0 mm limit.", "DECISION-41"],
      ["Applicable limit", "B17 allows an offset of at most 1.0 mm.", "SPEC-7"],
    ],
    document: "Issue disposition draft",
    documentId: "ISSUE-58 / DRAFT",
    status: "Different acceptance limit",
    finding: "The earlier approval does not cover this issue.",
    explanation: "The observed 1.4 mm offset exceeds the current 1.0 mm limit. The previous decision used a different specification.",
    action: "The quality owner records the disposition against SPEC-7. Approval, waiver and closure remain open.",
    retained: "The cosmetic finding makes no claim about functional performance.",
    href: "/review#issue-disposition",
    link: "Inspect the issue disposition",
  },
];

export function WorkflowExplorer() {
  const group = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = examples[selectedIndex];

  return (
    <section id="workflows" className={`section ${styles.workflows}`} aria-labelledby="workflow-title">
      <div className="shell">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Engineering examples</p>
            <h2 id="workflow-title" className="section-title">What changed?<br />Which results still apply?</h2>
          </div>
          <p className="section-copy">Follow a result back to its test run, calibration and build revision. Each example shows the source records, the calculation or comparison, and the question left for the engineer.</p>
        </div>

        <fieldset className={styles.selector}>
          <legend className="sr-only">Choose a workflow example</legend>
          {examples.map((example, index) => (
            <label className={styles.choice} key={example.name}>
              <input
                type="radio"
                name={group}
                checked={index === selectedIndex}
                onChange={() => setSelectedIndex(index)}
                aria-controls={`${group}-workflow`}
              />
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <span>{example.name}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </label>
          ))}
        </fieldset>

        <div className={styles.workspace} id={`${group}-workflow`}>
          <div className={styles.inputs}>
            <p className={styles.label}>Supplied records</p>
            <h3>{selected.question}</h3>
            <ol>
              {selected.inputs.map(([name, description, reference]) => (
                <li key={name}>
                  <div><FileText size={15} aria-hidden="true" /><strong>{name}</strong></div>
                  <p>{description}</p>
                  <span>{reference}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.output}>
            <div className={styles.documentHeader}>
              <span>{selected.document}</span>
              <span>{selected.documentId}</span>
            </div>
            <div className={styles.documentBody} aria-live="polite" aria-atomic="true">
              <p className={styles.status}><span aria-hidden="true" />{selected.status}</p>
              <h4>{selected.finding}</h4>
              <p className={styles.explanation}>{selected.explanation}</p>
              <div className={styles.owner}>
                <p><UserRound size={15} aria-hidden="true" />Human decision</p>
                <p>{selected.action}</p>
              </div>
              <p className={styles.retained}>{selected.retained}</p>
            </div>
            <Link className={styles.inspect} href={selected.href}>{selected.link}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <p className={styles.caption}>Illustrative expected outputs using fictional engineering records. Each full example lets you change a fact and download the resulting review.</p>

        <div className={styles.planned}>
          <div><span className={styles.label}>Planned workflows</span><p>Other recurring jobs we’re designing for.</p></div>
          <div><h3>Failure investigation</h3><p>Organize device logs, firmware versions and test observations into an incident timeline. Give the debugging engineer the gaps and checks still needed to isolate the fault.</p></div>
          <div><h3>Test preparation</h3><p>Draft a test checklist from the current requirements: setup, measurements, acceptance criteria and records the validation engineer needs to capture.</p></div>
        </div>
      </div>
    </section>
  );
}
