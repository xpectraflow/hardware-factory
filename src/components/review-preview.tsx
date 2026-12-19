"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Download, FileText, Gauge, Minus } from "lucide-react";
import {
  reviewExamples, reviewOrder, reviewMarkdown, reviewPrompt, compareTestRuns, sourceReferenceId, calibrations, kpa, kpaPerVolt,
  type ReviewExample, type ReviewKind, type ReviewRecord, type ReviewScenario,
} from "@/lib/review-examples";
import { CopyButton } from "./copy-button";
import styles from "./review-preview.module.css";

const presentation = {
  test: {
    heading: "Compare test runs.", description: "Change the calibration. Check the result.",
    actions: {
      missing: "Confirm the calibration assigned to RUN-42.",
      same: "Review the pressure delta against the test objectives.",
      revised: "Review the delta with both calibration records.",
    },
  },
  change: {
    heading: "Review an ECO.", description: "Does the previous test cover this build?",
    actions: {
      unknown: "Confirm the received lot and housing revision.",
      original: "Review the matched configuration for T3 reuse.",
      changed: "Review equivalence evidence or scope a seating test.",
    },
  },
  issue: {
    heading: "Review the disposition.", description: "Same symptom. Check the applicable limit.",
    actions: {
      revised: "Review ISSUE-58 against the current 1.0 mm limit.",
      original: "Record a new disposition for ISSUE-58.",
      unknown: "Obtain the applicable cosmetic specification.",
    },
  },
};

function ScenarioPicker({ scenarios, selected, onChange, legend, shortLabels = false }: {
  scenarios: ReviewScenario[];
  selected: ReviewScenario;
  onChange: (scenario: ReviewScenario) => void;
  legend: string;
  shortLabels?: boolean;
}) {
  const group = useId();
  const labels: Record<string, string> = { missing: "Missing", same: "Same", revised: "Revised" };
  return (
    <fieldset className={styles.scenarioPicker}>
      <legend>{legend}</legend>
      <div className={styles.choices}>
        {scenarios.map(scenario => (
          <label key={scenario.id} className={selected.id === scenario.id ? styles.selectedChoice : undefined}>
            <input type="radio" name={group} value={scenario.id} aria-label={scenario.label}
              checked={selected.id === scenario.id} onChange={() => onChange(scenario)} />
            <span>{shortLabels ? labels[scenario.id] : scenario.label}</span>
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

function TestReadings({ selected }: { selected: ReviewScenario }) {
  const calibration = selected.id === "same" ? calibrations.same : selected.id === "revised" ? calibrations.revised : null;
  const comparison = compareTestRuns(calibration);
  return (
    <div className={styles.testResult} aria-live="polite" aria-atomic="true">
      <div className={styles.measurements}>
        <div className={styles.baseline}>
          <dl>
            <dt><span>RUN-41</span><small>Baseline</small></dt>
            <dd>{kpa(comparison.baselineKpa)} <small>kPa</small></dd>
          </dl>
          <p>2.0 V <span>× {kpaPerVolt(calibrations.same)} kPa/V</span></p>
          <span className={styles.calibration}>CAL-A</span>
        </div>
        <div className={styles.current}>
          <dl>
            <dt><span>RUN-42</span><small>Comparison</small></dt>
            <dd key={selected.id} className={`${styles.enter} ${comparison.currentKpa === null ? styles.unknown : ""}`}>
              {comparison.currentKpa === null ? "Unknown" : <>{kpa(comparison.currentKpa)} <small>kPa</small></>}
            </dd>
          </dl>
          <p>2.2 V <span>{calibration === null ? "× unknown" : `× ${kpaPerVolt(calibration)} kPa/V`}</span></p>
          <span className={styles.calibration}>{calibration === null ? "Calibration missing" : selected.id === "same" ? "CAL-A" : "CAL-B"}</span>
        </div>
      </div>
      <div className={`${styles.delta} ${styles.enter}`} key={selected.id}>
        <span className={styles.deltaIcon} aria-hidden="true">{comparison.deltaKpa === null ? "?" : "Δ"}</span>
        <div>
          <h4>{comparison.deltaKpa === null ? "Calibration needed" : <>+{kpa(comparison.deltaKpa)} kPa <span>+{comparison.percentChange!.toFixed(1)}%</span></>}</h4>
          <p>{calibration === null ? "RUN-42 pressure is unresolved." : selected.id === "same" ? "Same calibration. Pressure delta calculated." : `Calibration changed: ${kpaPerVolt(calibrations.same)} → ${kpaPerVolt(calibrations.revised)} kPa/V.`}</p>
        </div>
      </div>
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
  const nextAction = (copy.actions as Record<string, string>)[selected.id];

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
        <span>{kind === "test" ? <Gauge size={15} aria-hidden="true" /> : <FileText size={15} aria-hidden="true" />}{kind === "test" ? "P1 / PRESSURE" : example.documentId}</span>
        <span className={styles.draft}>Example</span>
      </div>
      <header className={styles.reportHeader}>
        <h3 id={titleId}>{example.reportTitle}</h3>
        {kind !== "test" && <p>{example.reportSubtitle}</p>}
      </header>
      <ScenarioPicker scenarios={example.scenarios} selected={selected} onChange={select}
        legend={kind === "test" ? "RUN-42 calibration" : kind === "change" ? "Received housing" : "Applicable specification"} shortLabels={kind === "test"} />
      {kind === "test" ? <TestReadings selected={selected} /> : (
        <div className={`${styles.finding} ${styles[selected.tone]}`} aria-live="polite" aria-atomic="true">
          <div key={selected.id} className={styles.enter}>
            <div className={styles.findingTop}><span>{example.findingId}</span><span className={styles.status}>{selected.status}</span></div>
            <h4>{selected.title}</h4>
          </div>
        </div>
      )}
      {!compact && <div className={`${styles.nextStep} ${styles.enter}`} key={selected.id}>
        <span>Next check</span><p>{nextAction}</p><small>{selected.owner}</small>
      </div>}
      <div className={styles.unchanged}>
        <Minus size={13} aria-hidden="true" />
        {kind === "test" ? <p><span>PS-17</span><span>HW C</span><span>FW 1.3</span><span>FX-2</span><span>Same test conditions</span></p> : <p><strong>{example.stableTitle}</strong> <span>{example.stableSummary}</span></p>}
      </div>
      {!compact && <details className={`${styles.reviewDetails} disclosure`}>
        <summary>Review details <ChevronDown size={15} aria-hidden="true" /></summary>
        <div className={styles.detailContent}>
          <p>{selected.explanation}</p>
          <p>{selected.nextStep}</p>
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
        <span className={styles.pending}>{kind === "test" ? "Test-owner review pending" : "Reviewer decision pending"}</span>
        {compact ? <Link href={`/review#${example.anchor}`}>Inspect records <ArrowRight size={14} aria-hidden="true" /></Link> : (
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
  if (compact) return <ExampleReview compact kind="test" />;
  return <>{reviewOrder.map(kind => <ExampleReview key={kind} kind={kind} />)}</>;
}
