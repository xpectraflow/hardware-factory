"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import styles from "./workflow-explorer.module.css";

const stages = [
  {
    name: "Design",
    question: "Does the design meet the requirement?",
    jobs: [
      ["Trade studies", "Parts against timing, fit, interface and cost."],
      ["Design review packets", "Requirements, decisions and open items."],
      ["Drawing and BOM checks", "Revs, callouts and worst-case dimensions."],
      ["Schematic and datasheet checks", "Pinouts, registers and absolute limits."],
    ],
    document: "Sensor trade study",
    documentId: "S2 · DATASHEET REV C",
    status: "Superseded datasheet",
    finding: "Rev C flips the decision: 3.20 ms against a 3.00 ms budget.",
    explanation: "The obsolete rev B datasheet gives 2.90 ms and a false pass.",
    action: "Systems RE: test the 1 ms polling build before choosing sensor S.",
    retained: "Sensor T fails the ME-2 pocket: 0.00 mm worst-case clearance.",
    href: "/example",
    link: "Open the trade study",
  },
  {
    name: "Simulate",
    question: "Is the analysis ready for review?",
    jobs: [
      ["FEA and thermal setup", "Load cases, boundary conditions and allowables."],
      ["Margin-of-safety tables", "Every load case against the requirement."],
      ["Tolerance stack-ups", "Worst case at both limits."],
      ["Post-processing scripts", "Python for your solver exports."],
    ],
    document: "FEA review",
    documentId: "BRK-4 · SIM-7",
    status: "Wrong revision",
    finding: "SIM-7 ran on rev B. Rev C is 0.5 mm thinner.",
    explanation: "LC1 margin +0.36 on rev B. LC2 drop shock not analyzed.",
    action: "Analyst: re-solve on rev C with LC1, LC2 and a mesh study.",
    retained: "A hand estimate for rev C gives MS ≈ −0.06. Estimate only.",
    href: "/review#sim-review",
    link: "Open the FEA review",
  },
  {
    name: "Test",
    question: "Does every requirement have a test?",
    jobs: [
      ["DVP&R", "Requirement-to-test map with acceptance criteria."],
      ["Test procedures", "Setup, stimulus, measurement and pass/fail."],
      ["Test automation", "pytest and HIL scripts for your bench."],
      ["Test reports", "Results tied to the build they ran on."],
    ],
    document: "DVT coverage check",
    documentId: "DVP&R · REV B",
    status: "2 requirements untested",
    finding: "REQ-11 and REQ-14 have no test.",
    explanation: "T-01 runs at 25 °C only. REQ-11 needs 10 °C and 40 °C.",
    action: "Test lead: add T-07 thermal soak and T-08 OTA rollback.",
    retained: "T-03 drop ran on the EVT housing. ECO-31 changed it for DVT.",
    href: "/review#dvt-coverage",
    link: "Open the DVT check",
  },
  {
    name: "Build",
    question: "What does the change reopen?",
    jobs: [
      ["ECO impact", "Drawings, tests and work instructions a change touches."],
      ["Supplier PCNs", "Affected parts, lots and requalification."],
      ["NCR dispositions", "Precedent, current spec and options for MRB."],
      ["Work instructions", "Steps that change after an ECO."],
    ],
    document: "ECO impact",
    documentId: "ECO-17 · PCN-26-268781",
    status: "Received lot unknown",
    finding: "Confirm the housing lot before reusing the EVT seating test.",
    explanation: "TE changed the header housing. Same part number.",
    action: "Receiving: confirm the lot. Mechanical RE: decide T3 reuse.",
    retained: "T8 display test is unaffected. It stays a reuse candidate.",
    href: "/review#eco-impact",
    link: "Open the ECO",
  },
];

export function WorkflowExplorer() {
  const group = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = stages[selectedIndex];

  return (
    <section id="workflows" className={`section ${styles.workflows}`} aria-labelledby="workflow-title">
      <div className="shell">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Workflows</p>
            <h2 id="workflow-title" className="section-title">From requirements<br />to first article.</h2>
          </div>
          <p className="section-copy">Design, simulation, test and build. Every discipline on the program.</p>
        </div>

        <fieldset className={styles.selector}>
          <legend className="sr-only">Choose a stage</legend>
          {stages.map((stage, index) => (
            <label className={styles.choice} key={stage.name}>
              <input
                type="radio"
                name={group}
                checked={index === selectedIndex}
                onChange={() => setSelectedIndex(index)}
                aria-controls={`${group}-stage`}
              />
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <span>{stage.name}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </label>
          ))}
        </fieldset>

        <div className={styles.workspace} id={`${group}-stage`}>
          <div className={styles.inputs}>
            <p className={styles.label}>{selected.name} jobs</p>
            <h3>{selected.question}</h3>
            <ul key={selected.name} className={styles.enter}>
              {selected.jobs.map(([name, description]) => (
                <li key={name}><strong>{name}</strong><p>{description}</p></li>
              ))}
            </ul>
          </div>

          <div className={styles.output}>
            <div className={styles.documentHeader}>
              <span>{selected.document}</span>
              <span>{selected.documentId}</span>
            </div>
            <div className={styles.documentBody} aria-live="polite" aria-atomic="true">
              <div key={selected.name} className={styles.enter}>
                <p className={styles.status}><span aria-hidden="true" />{selected.status}</p>
                <h4>{selected.finding}</h4>
                <p className={styles.explanation}>{selected.explanation}</p>
                <div className={styles.owner}>
                  <p><UserRound size={15} aria-hidden="true" />Action item</p>
                  <p>{selected.action}</p>
                </div>
                <p className={styles.retained}>{selected.retained}</p>
              </div>
            </div>
            <Link className={styles.inspect} href={selected.href}>{selected.link}<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <p className={styles.caption}>Product preview. Featured examples use fictional records; each one has the records, an assistant prompt and a download.</p>
      </div>
    </section>
  );
}
