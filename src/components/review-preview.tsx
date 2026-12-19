"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Box, Check, ChevronDown, ClipboardCheck, Download, FileDiff, FileText, FileWarning, Minus } from "lucide-react";
import {
  reviewExamples, reviewOrder, reviewMarkdown, reviewPrompt, sourceReferenceId, marginOfSafety, formatMargin, coverageCounts,
  type CoverageRow, type ReviewExample, type ReviewKind, type ReviewRecord, type ReviewScenario, type SimReadout as SimData,
} from "@/lib/review-examples";
import { CopyButton } from "./copy-button";
import styles from "./review-preview.module.css";

const presentation: Record<ReviewKind, { heading: string; description: string; actions: Record<string, string> }> = {
  sim: {
    heading: "Review an FEA.", description: "Is the analysis ready for design review?",
    actions: {
      "rev-b": "Re-solve on rev C with LC1, LC2 and a mesh study.",
      "rev-c": "RE decides: reverse ECO-22 or add the ECO-23 rib.",
      "rev-d": "Take SIM-9 and ECO-23 to the design review.",
    },
  },
  dvt: {
    heading: "Check DVT coverage.", description: "Does every requirement have a test?",
    actions: {
      "rev-a": "Draft T-06, T-07 and T-08 with acceptance criteria.",
      "rev-b": "Draft T-07 thermal soak and T-08 OTA rollback.",
      "rev-c": "RE reviews rev C. Run T-03 again on DVT units.",
    },
  },
  change: {
    heading: "Assess an ECO.", description: "Does the EVT test cover the DVT build?",
    actions: {
      unknown: "Confirm the received lot and housing revision.",
      original: "RE reviews the matched configuration for T3 reuse.",
      changed: "Review equivalence evidence or scope a seating test.",
    },
  },
  ncr: {
    heading: "Disposition an NCR.", description: "Same defect. Check the applicable spec.",
    actions: {
      revised: "MRB dispositions NCR-58 against the 1.0 mm limit.",
      original: "MRB records a new disposition for NCR-58.",
      unknown: "Get the cosmetic spec that applies to DVT.",
    },
  },
};

const icons = { sim: Box, dvt: ClipboardCheck, change: FileDiff, ncr: FileWarning };

function ScenarioPicker({ example, selected, onChange, shortLabels = false }: {
  example: ReviewExample;
  selected: ReviewScenario;
  onChange: (scenario: ReviewScenario) => void;
  shortLabels?: boolean;
}) {
  const group = useId();
  return (
    <fieldset className={styles.scenarioPicker}>
      <legend>{example.pickerLegend}</legend>
      <div className={styles.choices}>
        {example.scenarios.map(scenario => (
          <label key={scenario.id} className={selected.id === scenario.id ? styles.selectedChoice : undefined}>
            <input type="radio" name={group} value={scenario.id} aria-label={scenario.label}
              checked={selected.id === scenario.id} onChange={() => onChange(scenario)} />
            <span>{shortLabels && example.shortLabels ? example.shortLabels[scenario.id] : scenario.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Records({ records, example }: { records: ReviewRecord[]; example: ReviewExample }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function revealHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !disclosure.current?.contains(target)) return;
      disclosure.current.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: "center" }));
    }
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, []);

  return (
    <details className={styles.sourceDisclosure} ref={disclosure}>
      <summary><FileText size={15} aria-hidden="true" /><span>Source records</span><small>{records.length}</small><ChevronDown size={15} aria-hidden="true" /></summary>
      <aside className={styles.records} aria-label={example.sourcesLabel}>
        <ol>
          {records.map(record => (
            <li key={record.id} id={`${example.kind}-${record.id.toLowerCase()}`} tabIndex={-1}>
              <div className={styles.recordTop}><span>{record.id}</span><small>{record.public ? "Public source" : "Fictional"}</small></div>
              <h4>{record.label}</h4>
              <p>{record.body}</p>
              {record.href && <a href={record.href} target="_blank" rel="noopener noreferrer">Open supplier notice <ArrowUpRight size={13} aria-hidden="true" /></a>}
            </li>
          ))}
        </ol>
      </aside>
    </details>
  );
}

function SimReadout({ sim, scenarioId }: { sim: SimData; scenarioId: string }) {
  return (
    <div className={styles.readout}>
      <div className={styles.readoutMeta}><span>{sim.geometry}</span><span>{sim.mesh}</span></div>
      <table className={styles.margins}>
        <caption className="sr-only">Margin of safety by load case, {sim.source}</caption>
        <thead><tr><th scope="col">Load case</th><th scope="col">Peak stress</th><th scope="col">MS</th></tr></thead>
        <tbody key={scenarioId} className={styles.enter}>
          {sim.loads.map(load => {
            const ms = load.stressMpa === null ? null : marginOfSafety(load.stressMpa);
            return (
              <tr key={load.id}>
                <th scope="row"><span>{load.id}</span><small>{load.label}</small></th>
                <td>{load.stressMpa === null ? <span className={styles.notAnalyzed}>Not analyzed</span> : `${load.stressMpa} MPa`}</td>
                <td><span className={`${styles.margin} ${ms === null ? styles.marginMissing : ms < 0 ? styles.marginNegative : styles.marginPositive}`}>
                  {ms === null ? "—" : formatMargin(ms)}
                </span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const coverageLabels = { covered: "Covered", partial: "Partial", none: "No test" } as const;

function CoverageReadout({ rows, scenarioId }: { rows: CoverageRow[]; scenarioId: string }) {
  const counts = coverageCounts(rows);
  return (
    <div className={styles.readout}>
      <div className={styles.readoutMeta}><span>Covered {counts.covered} · Partial {counts.partial} · No test {counts.none}</span><span>{rows.length} requirements</span></div>
      <ul className={`${styles.coverage} ${styles.enter}`} key={scenarioId} aria-label="Requirement coverage">
        {rows.map(row => (
          <li key={row.req} className={styles[row.status]}>
            <span className={styles.req}>{row.req}</span>
            <span className={styles.requirement}>{row.requirement}</span>
            <span className={styles.coverageStatus}>{row.tests ?? coverageLabels[row.status]}<span className="sr-only"> · {coverageLabels[row.status]}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function revealRecord(id: string) {
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details) details.open = true;
  requestAnimationFrame(() => {
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "center" });
  });
}

function ExampleReview({ compact = false, kind }: { compact?: boolean; kind: ReviewKind }) {
  const example = reviewExamples[kind];
  const [selected, setSelected] = useState(example.scenarios[0]);
  const [downloaded, setDownloaded] = useState(false);
  const titleId = useId();
  const records = example.records(selected);
  const copy = presentation[kind];
  const nextAction = copy.actions[selected.id];
  const artifact = example.artifact?.(selected);
  const Icon = icons[kind];

  function select(scenario: ReviewScenario) {
    setSelected(scenario);
    setDownloaded(false);
  }

  function download() {
    const content = reviewMarkdown(kind, selected);
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `xpectra-${example.downloadPrefix}-${selected.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  const report = (
    <article className={`${styles.panel} ${compact ? styles.compact : ""}`} aria-labelledby={titleId}>
      <div className={styles.toolbar}>
        <span><Icon size={15} aria-hidden="true" />{example.toolbarLabel}</span>
        <span className={styles.draft}>Example</span>
      </div>
      <header className={styles.reportHeader}>
        <h3 id={titleId}>{example.reportTitle}</h3>
        <p>{example.reportSubtitle}</p>
      </header>
      <ScenarioPicker example={example} selected={selected} onChange={select} shortLabels={compact} />
      <div aria-live="polite" aria-atomic="true">
        {selected.sim && <SimReadout sim={selected.sim} scenarioId={selected.id} />}
        {selected.coverage && <CoverageReadout rows={selected.coverage} scenarioId={selected.id} />}
        <div className={`${styles.finding} ${styles[selected.tone]}`}>
          <div key={selected.id} className={styles.enter}>
            <div className={styles.findingTop}><span>{example.findingId}</span><span className={styles.status}>{selected.status}</span></div>
            <h4>{selected.title}</h4>
          </div>
        </div>
      </div>
      {!compact && <div className={`${styles.nextStep} ${styles.enter}`} key={selected.id}>
        <span>Action item</span><p>{nextAction}</p><small>{selected.owner}</small>
      </div>}
      <div className={styles.unchanged}>
        <Minus size={13} aria-hidden="true" />
        <p><strong>{example.stableTitle}</strong> <span>{example.stableSummary}</span></p>
      </div>
      {!compact && <details className={`${styles.reviewDetails} disclosure`}>
        <summary>Review details <ChevronDown size={15} aria-hidden="true" /></summary>
        <div className={styles.detailContent}>
          <p>{selected.explanation}</p>
          <p>{selected.nextStep}</p>
          {artifact && (
            <figure className={styles.artifact}>
              <figcaption>{artifact.label}</figcaption>
              <pre><code>{artifact.code}</code></pre>
            </figure>
          )}
          <p className={styles.scope}>{example.scope}</p>
          <div className={styles.references} aria-label="Supporting records">
            {selected.references.map(reference => {
              const id = sourceReferenceId(example, reference);
              return <a key={reference} href={`#${id}`} onClick={() => revealRecord(id)}>{reference}</a>;
            })}
          </div>
        </div>
      </details>}
      <footer className={styles.reportFooter}>
        <span className={styles.pending}>{example.pending}</span>
        {compact ? <Link href={`/review#${example.anchor}`}>Inspect the analysis <ArrowRight size={14} aria-hidden="true" /></Link> : (
          <div className={styles.footerActions}>
            <CopyButton text={reviewPrompt(kind, selected)} label="Copy prompt" className={styles.footerButton} />
            <button type="button" className={styles.footerButton} onClick={download}>
              {downloaded ? <Check size={14} aria-hidden="true" /> : <Download size={14} aria-hidden="true" />}
              {downloaded ? "Downloaded .md" : "Download this draft"}
            </button>
            <span className="sr-only" role="status">{downloaded ? "The Markdown download contains the selected scenario and its supplied records." : ""}</span>
          </div>
        )}
      </footer>
    </article>
  );

  if (compact) return <div className={styles.preview}>{report}</div>;

  return (
    <section id={example.anchor} className={styles.example} aria-labelledby={`${kind}-heading`}>
      <div className={styles.exampleHeading}>
        <p className="eyebrow">{example.sectionLabel}</p>
        <h2 id={`${kind}-heading`}>{copy.heading}</h2>
        <p>{copy.description}</p>
        <span className={styles.revisions}>{example.from} <ArrowRight size={13} aria-hidden="true" /> {example.to}</span>
      </div>
      <div className={styles.output}>
        {report}
        <p className={styles.assistantHint}>
          Run it yourself: copy the prompt into{" "}
          <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> or{" "}
          <a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Claude</a>, then compare its answer with the draft.
        </p>
        <Records records={records} example={example} />
      </div>
    </section>
  );
}

export function ReviewPreview({ compact = false }: { compact?: boolean }) {
  if (compact) return <ExampleReview compact kind="sim" />;
  return <>{reviewOrder.map(kind => <ExampleReview key={kind} kind={kind} />)}</>;
}
