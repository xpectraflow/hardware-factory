"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Download, FileText, Minus } from "lucide-react";
import {
  reviewExamples,
  reviewOrder,
  reviewMarkdown,
  compareTestRuns,
  sourceReferenceId,
  type ReviewExample,
  type ReviewKind,
  type ReviewRecord,
  type ReviewScenario,
} from "@/lib/review-examples";
import styles from "./review-preview.module.css";

function ScenarioPicker({
  scenarios,
  selected,
  onChange,
  legend,
}: {
  scenarios: ReviewScenario[];
  selected: ReviewScenario;
  onChange: (scenario: ReviewScenario) => void;
  legend: string;
}) {
  const group = useId();
  return (
    <fieldset className={styles.scenarioPicker}>
      <legend>{legend}</legend>
      <div className={styles.choices}>
        {scenarios.map(scenario => (
          <label key={scenario.id} className={selected.id === scenario.id ? styles.selectedChoice : undefined}>
            <input
              type="radio"
              name={group}
              value={scenario.id}
              checked={selected.id === scenario.id}
              onChange={() => onChange(scenario)}
            />
            <span>{scenario.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Records({ records, example }: { records: ReviewRecord[]; example: ReviewExample }) {
  return (
    <aside className={styles.records} aria-label={example.sourcesLabel}>
      <div className={styles.recordsHeading}>
        <h3>Supplied records</h3>
        <span>{records.length} records</span>
      </div>
      <ol>
        {records.map(record => (
          <li key={record.id} id={`${example.kind}-${record.id.toLowerCase()}`}>
            <div className={styles.recordTop}>
              <span>{record.id}</span>
              <small>{record.public ? "Public source" : "Fictional"}</small>
            </div>
            <h4>{record.label}</h4>
            <p>{record.body}</p>
            {record.href && <a href={record.href} target="_blank" rel="noopener noreferrer">Open supplier notice <ArrowUpRight size={13} aria-hidden="true" /></a>}
          </li>
        ))}
      </ol>
    </aside>
  );
}

function ExampleReview({ compact = false, kind }: { compact?: boolean; kind: ReviewKind }) {
  const example = reviewExamples[kind];
  const scenarios = example.scenarios;
  const [selected, setSelected] = useState(scenarios[0]);
  const [downloaded, setDownloaded] = useState(false);
  const records = example.records(selected);
  const titleId = useId();
  const dynamicId = useId();
  const comparison = compact && kind === "test"
    ? compareTestRuns(selected.id === "same" ? 10 : selected.id === "revised" ? 20 : null)
    : null;

  function select(scenario: ReviewScenario) {
    setSelected(scenario);
    setDownloaded(false);
  }

  function download() {
    const content = reviewMarkdown(kind, selected);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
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
    <article className={`${styles.panel} ${compact ? styles.compact : styles.fullPanel}`} aria-labelledby={titleId}>
      <div className={styles.toolbar}>
        <span><FileText size={15} aria-hidden="true" /> {example.documentId}</span>
        <span className={styles.draft}>Illustrative draft</span>
      </div>
      <div className={styles.reportHeader}>
        {!compact && <div className={styles.documentPath}>{example.context} <span>/</span> {example.from} <ArrowRight size={12} aria-hidden="true" /> {example.to}</div>}
        <h3 id={titleId}>{example.reportTitle}</h3>
        <p>{example.reportSubtitle}</p>
      </div>

      <ScenarioPicker scenarios={scenarios} selected={selected} onChange={select} legend={compact ? "Calibration record" : example.pickerLegend} />

      <div className={styles.findings} aria-live="polite" aria-atomic="true" id={dynamicId}>
        <div className={`${styles.finding} ${styles[selected.tone]}`}>
          {!compact && <div className={styles.findingTop}>
            <span className={styles.findingId}>{example.findingId}</span>
            <span className={styles.status}><span aria-hidden="true" />{selected.status}</span>
          </div>}
          {comparison && <dl className={styles.measurements}>
            <div><dt>RUN-41</dt><dd>{comparison.baselineKpa} <small>kPa</small></dd></div>
            <div><dt>RUN-42</dt><dd>{comparison.currentKpa ?? "Unknown"}{comparison.currentKpa !== null && <> <small>kPa</small></>}</dd></div>
          </dl>}
          <h4>{selected.title}</h4>
          {!compact && <p>{selected.explanation}</p>}
          {!compact && (
            <div className={styles.nextStep}>
              <span>Proposed next step</span>
              <p>{selected.nextStep}</p>
              <dl><dt>Suggested owner</dt><dd>{selected.owner}</dd></dl>
            </div>
          )}
          {!compact && <div className={styles.references} aria-label="Supporting records">
            {selected.references.map(reference => <a key={reference} href={`#${sourceReferenceId(example, reference)}`}>{reference}</a>)}
          </div>}
        </div>
        <div className={styles.unchanged}>
          <span className={styles.stableIcon} aria-hidden="true"><Minus size={13} /></span>
          <div>
            {!compact && <h4>{example.stableTitle}</h4>}
            <p>{example.stableSummary}</p>
          </div>
          {!compact && <span className={styles.unchangedLabel}>Unchanged</span>}
        </div>
      </div>

      <div className={styles.reportFooter}>
        {compact ? (
          <>
            <span>{example.compactFooter}</span>
            <Link href={`/review#${example.anchor}`}>Inspect the records <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </>
        ) : (
          <>
            <p>{example.footerNote}</p>
            <button type="button" className="btn btn-secondary" onClick={download}>
              {downloaded ? <Check size={15} aria-hidden="true" /> : <Download size={15} aria-hidden="true" />}
              {downloaded ? "Downloaded .md" : "Download this draft"}
            </button>
            <span className="sr-only" role="status">{downloaded ? "The Markdown download contains the selected scenario and its supplied records." : ""}</span>
          </>
        )}
      </div>
    </article>
  );

  if (compact) {
    return <div className={styles.preview}>{report}<p className={styles.previewNote}>Predefined example · No live model run</p></div>;
  }

  return (
    <section id={example.anchor} className={styles.example} aria-labelledby={`${kind}-heading`}>
      <div className={styles.exampleHeading}>
        <p className="eyebrow">{example.sectionLabel}</p>
        <h2 id={`${kind}-heading`}>{example.heading}</h2>
        <p>{example.description}</p>
      </div>
      <div className={styles.fullLayout}>
        <Records records={records} example={example} />
        <div className={styles.output}>{report}
          <p className={styles.scope}>{example.scope}</p>
        </div>
      </div>
    </section>
  );
}

export function ReviewPreview({ compact = false }: { compact?: boolean }) {
  if (compact) return <ExampleReview compact kind="test" />;
  return <>{reviewOrder.map(kind => <ExampleReview key={kind} kind={kind} />)}</>;
}
