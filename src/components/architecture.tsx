"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowDown, ArrowUpRight, Check, Cpu, GitFork, Network, ShieldCheck } from "lucide-react";

const layers = [
  {
    id: "models",
    name: "Model Foundry",
    icon: Cpu,
    heading: "The right model for each engineering task.",
    description: "Route CAD, PCB/DFM, firmware, procurement, and test workloads through one gateway. Run open-weight models on your own compute or route approved tasks to frontier models.",
    link: "Explore a workflow",
    href: "#orchestration",
    chain: [["Incoming work", "CAD · ECAD · firmware · BOM"], ["Hardware model gateway", "Task and policy-based routing"], ["Deployment options", "Self-hosted · private VPC · approved APIs"]],
  },
  {
    id: "eval-layer",
    name: "Continuous Evals",
    icon: ShieldCheck,
    heading: "Catch regressions before a model ships.",
    description: "Check model and prompt changes against engineering rules, datasheets, historical test cases, and golden datasets. Fall back to a verified model when a check fails.",
    link: "Explore the eval dashboard",
    href: "#evals",
    chain: [["Candidate", "Model or prompt revision"], ["Regression checks", "Physics · rules · golden datasets"], ["Release decision", "Promote · review · fall back"]],
  },
  {
    id: "integrations",
    name: "Deep Integrations",
    icon: GitFork,
    heading: "Keep your existing systems of record.",
    description: "Connect SolidWorks, Altium, GitHub, PLM, ERP, and testbeds. XpectraFlow links engineering records across tools and keeps source revisions attached to each result.",
    link: "See how sources are used",
    href: "#orchestration",
    chain: [["Systems of record", "MCAD · ECAD · Git · PLM · ERP"], ["Synchronized engineering context", "Revisions · ownership · dependencies"], ["Source evidence", "Datasheets · commits · test runs"]],
  },
  {
    id: "systems",
    name: "Systems Orchestration",
    icon: Network,
    heading: "Turn a question into an engineering plan.",
    description: "Build a work breakdown, check supplier lead times, and trace engineering changes across mechanical, electrical, and firmware work from one command layer.",
    link: "Try the orchestration terminal",
    href: "#orchestration",
    chain: [["Engineering request", "Planning · ECO impact · BOM audit"], ["Execution and evidence", "Retrieve · evaluate · synthesize"], ["Program outputs", "Critical path · risk register · work breakdown"]],
  },
];

export function Architecture() {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  useEffect(() => {
    function selectFromHash() {
      const index = layers.findIndex(({ id }) => window.location.hash === `#${id}`);
      if (index !== -1) setActive(index);
    }

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);

  function selectTab(index: number) {
    setActive(index);
    if (layers.some(({ id }) => window.location.hash === `#${id}`)) {
      window.history.replaceState(null, "", `#${layers[index].id}`);
    }
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextTabs: Record<string, number> = {
      ArrowLeft: (index + layers.length - 1) % layers.length,
      ArrowRight: (index + 1) % layers.length,
      Home: 0,
      End: layers.length - 1,
    };
    const next = nextTabs[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    document.getElementById(layers[next].id)?.focus();
  }

  return (
    <div className="architecture">
      <div className="architecture-tabs" role="tablist" aria-label="AI Factory layers">
        {layers.map(({ id, name, icon: Icon }, index) => (
          <button id={id} role="tab" type="button" key={id} tabIndex={index === active ? 0 : -1} aria-selected={index === active} aria-controls={`${id}-panel`} onClick={() => selectTab(index)} onKeyDown={(event) => handleKey(event, index)}>
            <Icon size={17} aria-hidden="true" />{name}
          </button>
        ))}
      </div>
      {layers.map((candidate, index) => (
        <div id={`${candidate.id}-panel`} role="tabpanel" aria-labelledby={candidate.id} tabIndex={0} hidden={index !== active} className="architecture-panel" key={candidate.id}>
          {index === active && (
            <>
              <div className="architecture-copy">
                <span className="icon-tile architecture-icon"><layer.icon size={25} aria-hidden="true" /></span>
                <h3>{layer.heading}</h3>
                <p>{layer.description}</p>
                <a className="text-link" href={layer.href}>{layer.link} <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
              <ol className="architecture-flow" aria-label={`${layer.name} workflow`}>
                {layer.chain.map(([title, detail], step) => (
                  <li key={title}>
                    {step !== 0 && <ArrowDown size={16} className="flow-arrow" aria-hidden="true" />}
                    <div className="flow-node" data-active={step === 1}>
                      <span className="flow-indicator">{step === 2 ? <Check size={15} aria-hidden="true" /> : <span />}</span>
                      <span><strong>{title}</strong><small>{detail}</small></span>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
