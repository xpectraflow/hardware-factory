"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Box, Check, CircuitBoard, GitBranch, LoaderCircle, PackageSearch, Play, ShieldCheck, SquareTerminal } from "lucide-react";

const sourceIcons = [Box, CircuitBoard, GitBranch, PackageSearch];

const scenarios = [
  {
    name: "Project planning",
    prompt: "Estimate the timeline and build a plan for the Rev-3 satellite payload controller.",
    trace: [
      ["SolidWorks CAD", "Read assembly and interface revisions"],
      ["Altium PCB", "Check board readiness and DFM rules"],
      ["GitHub firmware", "Map firmware and HIL dependencies"],
      ["BOM & suppliers", "Resolve stock and lead times"],
    ],
    output: "Work breakdown & critical path",
    items: [
      ["01", "Mechanical & PCB review", "Weeks 1–3", 0, 3],
      ["02", "Firmware & board bring-up", "Weeks 3–6", 2, 4],
      ["03", "Integration & HIL validation", "Weeks 6–8", 5, 3],
    ],
    note: "Critical path · Connector lead time",
  },
  {
    name: "ECO impact",
    prompt: "What changes downstream if we swap the controller MCU on Rev-3?",
    trace: [
      ["SolidWorks CAD", "Check enclosure and clearance"],
      ["Altium PCB", "Compare pad layouts and pin maps"],
      ["GitHub firmware", "Trace HAL and HIL test dependencies"],
      ["BOM & suppliers", "Check alternate lead time and stock"],
    ],
    output: "Engineering change impact",
    items: [
      ["PCB", "Footprint & pin mapping", "Review"],
      ["FW", "HAL and HIL test cases", "Update"],
      ["BOM", "Qualified alternate", "In stock"],
    ],
    note: "Approval required · Electrical lead",
  },
  {
    name: "BOM & DFM audit",
    prompt: "Audit the Rev-4 BOM for obsolescence and check the PCB for DFM risks.",
    trace: [
      ["SolidWorks CAD", "Check mechanical keep-outs"],
      ["Altium PCB", "Run fabrication rule checks"],
      ["GitHub firmware", "Match release to the board revision"],
      ["BOM & suppliers", "Check lifecycle and alternates"],
    ],
    output: "Manufacturing readiness report",
    items: [
      ["DFM", "Gerber rule checks", "Passed"],
      ["BOM", "End-of-life capacitor", "Flagged"],
      ["ALT", "Candidate replacements", "2 found"],
    ],
    note: "Review required · Component substitution",
  },
];

export function OrchestrationTerminal() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(scenarios[0].trace.length);
  const scenario = scenarios[selected];
  const finished = step === scenario.trace.length;

  useEffect(() => {
    if (finished) return;
    const timer = window.setTimeout(() => setStep((previous) => previous + 1), 440);
    return () => window.clearTimeout(timer);
  }, [finished, selected, step]);

  function run(scenarioIndex: number) {
    setSelected(scenarioIndex);
    setStep(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? scenarios[scenarioIndex].trace.length : 0);
  }

  return (
    <div className="terminal" id="orchestration" aria-label="Interactive orchestration terminal">
      <div className="terminal-bar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <div className="terminal-title"><SquareTerminal size={15} aria-hidden="true" /> Orchestration terminal</div>
        <span className="demo-label">Simulation</span>
      </div>

      <div className="terminal-body">
        <div className="scenario-buttons" role="group" aria-label="Run an example workflow">
          {scenarios.map(({ name }, index) => (
            <button type="button" key={name} aria-pressed={selected === index} onClick={() => run(index)}>
              {name}
            </button>
          ))}
        </div>

        <div className="terminal-prompt">
          <span className="prompt-marker" aria-hidden="true">❯</span>
          <p>{scenario.prompt}</p>
          <button className="run-button" type="button" onClick={() => run(selected)} disabled={!finished} aria-label="Run workflow again" title="Run workflow again">
            <Play aria-hidden="true" size={15} />
          </button>
        </div>

        <div className="trace-header"><span>Execution trace</span><span>{step}/{scenario.trace.length} sources</span></div>
        <ol className="trace-list" aria-label="Execution steps">
          {scenario.trace.map(([source, detail], index) => {
            const SourceIcon = sourceIcons[index];
            const complete = index < step;
            const active = step === index;
            return (
              <li key={source} data-state={complete ? "complete" : active ? "active" : "pending"}>
                <span className="trace-icon"><SourceIcon size={14} aria-hidden="true" /></span>
                <span className="trace-source">{source}</span>
                <span className="trace-detail">{detail}</span>
                <span className="trace-state">
                  {complete ? <Check size={14} aria-label="Complete" /> : active ? <LoaderCircle className="spinner" size={14} aria-label="Running" /> : <span aria-label="Pending">·</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="terminal-output" aria-busy={!finished}>
          {finished ? (
            <>
              <div className="output-head">
                <span><ArrowRight size={14} aria-hidden="true" /> {scenario.output}</span>
                <span className="eval-badge"><ShieldCheck size={13} aria-hidden="true" /> Eval passed</span>
              </div>
              <ul className="output-list">
                {scenario.items.map(([id, label, value, start, duration]) => (
                  <li key={id}>
                    <span className="output-id">{id}</span>
                    <span>{label}</span>
                    {typeof start === "number" && typeof duration === "number" && (
                      <span className="timeline" aria-hidden="true">
                        <i style={{ insetInlineStart: `${start / 8 * 100}%`, width: `${duration / 8 * 100}%` }} />
                      </span>
                    )}
                    <span className="output-value">{value}</span>
                  </li>
                ))}
              </ul>
              <div className="output-note"><span aria-hidden="true" />{scenario.note}</div>
            </>
          ) : (
            <div className="output-waiting"><LoaderCircle className="spinner" size={18} aria-hidden="true" /> Gathering evidence and running checks…</div>
          )}
        </div>
        <p className="sr-only" role="status">
          {finished ? `${scenario.name} complete. Evaluation passed. ${scenario.output} available.` : `${scenario.name} running.`}
        </p>
      </div>
    </div>
  );
}
