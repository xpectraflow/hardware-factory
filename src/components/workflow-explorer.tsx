"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, UserRound } from "lucide-react";
import styles from "./workflow-explorer.module.css";

const examples = [
  {
    name: "Test run comparison",
    question: "Same test configuration?",
    inputs: [
      ["Baseline", "2.0 V → 20 kPa", "RUN-41 · CAL-A"],
      ["Latest", "2.2 V · calibration missing", "RUN-42"],
      ["Configuration", "HW C · FW 1.3 · FX-2", "CONFIG-41-42 · CONDITIONS-41-42"],
    ],
    document: "Test-run comparison",
    documentId: "RUN-41 / RUN-42 · DRAFT",
    status: "Calibration missing",
    finding: "Confirm the calibration before comparing pressure.",
    explanation: "Pressure delta needs RUN-42’s calibration.",
    action: "Test owner: confirm RUN-42 calibration, then compare pressure.",
    retained: "PS-17. Same fixture and conditions. Mean voltages retained; cause unresolved.",
    href: "/review#test-comparison",
    link: "Inspect the test comparison",
  },
  {
    name: "Engineering change review",
    question: "Same connector housing?",
    inputs: [
      ["Supplier PCN", "Housing geometry changed", "PCN-26-268781"],
      ["Seating test", "T3 passed · original housing", "TEST-16 · row 3"],
      ["B17 connector", "TE 1746062-1 · lot unknown", "RCV-17 · line 3"],
      ["Display check", "T8 passed · unchanged simulation setup", "TEST-16 · row 8; PLAN-4"],
    ],
    document: "Connector change review",
    documentId: "ECO-17 / DRAFT",
    status: "Received lot unknown",
    finding: "Confirm the lot before reusing the seating result.",
    explanation: "Same part number. Housing geometry unconfirmed.",
    action: "Receiving: confirm lot. Mechanical reviewer: decide T3 reuse.",
    retained: "T8: simulation evidence remains a reuse candidate.",
    href: "/review#change-review",
    link: "Inspect the change review",
  },
  {
    name: "Recurring issue disposition",
    question: "Same acceptance limit?",
    inputs: [
      ["Label offset", "B17 · 1.4 mm", "ISSUE-58"],
      ["Previous approval", "B16 · 2.0 mm limit", "DECISION-41"],
      ["Current limit", "B17 · 1.0 mm maximum", "SPEC-7"],
    ],
    document: "Issue disposition draft",
    documentId: "ISSUE-58 / DRAFT",
    status: "Different acceptance limit",
    finding: "The 1.4 mm offset exceeds the current limit.",
    explanation: "Prior approval used a 2.0 mm limit.",
    action: "Quality reviewer: record the disposition against SPEC-7.",
    retained: "Approval, waiver and closure remain open. Cosmetic result only.",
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
            <p className="eyebrow">Worked examples</p>
            <h2 id="workflow-title" className="section-title">Same setup?<br />Same part? Same limit?</h2>
          </div>
          <p className="section-copy">Test evidence. Engineering changes. Issue disposition.</p>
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
                <p><UserRound size={15} aria-hidden="true" />Next step</p>
                <p>{selected.action}</p>
              </div>
              <details className={styles.detail} key={selected.name}>
                <summary>Scope notes</summary>
                <p>{selected.retained}</p>
              </details>
            </div>
            <Link className={styles.inspect} href={selected.href}>{selected.link}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <p className={styles.caption}>Fictional builds · Predefined outcomes · Full records and downloads linked above.</p>

        <div className={styles.planned}>
          <div><span className={styles.label}>Planned workflows</span></div>
          <div><h3>Board bring-up</h3><p>Rails, boot logs, board revision. Draft reproduction steps and open checks.</p></div>
          <div><h3>Verification test plans</h3><p>Requirements and build changes. Draft setup, stimulus and acceptance criteria.</p></div>
        </div>
      </div>
    </section>
  );
}
