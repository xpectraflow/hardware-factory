"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Download, FileText, Minus } from "lucide-react";
import {
  changeRecords,
  changeScenarios,
  issueRecords,
  issueScenarios,
  reviewMarkdown,
  type ReviewRecord,
  type ReviewScenario,
} from "@/lib/review-examples";
import styles from "./review-preview.module.css";

function ScenarioPicker({
  scenarios,
  selected,
  onChange,
  kind,
}: {
  scenarios: ReviewScenario[];
  selected: ReviewScenario;
  onChange: (scenario: ReviewScenario) => void;
  kind: "change" | "issue";
}) {
  const group = useId();
  return (
    <fieldset className={styles.scenarioPicker}>
      <legend>{kind === "change" ? "Change the receiving record" : "Change the applicable specification"}</legend>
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

function Records({ records, kind }: { records: ReviewRecord[]; kind: "change" | "issue" }) {
  return (
    <aside className={styles.records} aria-label={kind === "change" ? "Change review source records" : "Issue disposition source records"}>
      <div className={styles.recordsHeading}>
        <h3>Supplied records</h3>
        <span>{records.length} records</span>
      </div>
      <ol>
        {records.map(record => (
          <li key={record.id} id={`${kind}-${record.id.toLowerCase()}`}>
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

function ExampleReview({ compact = false, kind }: { compact?: boolean; kind: "change" | "issue" }) {
  const scenarios = kind === "change" ? changeScenarios : issueScenarios;
  const [selected, setSelected] = useState(scenarios[0]);
  const [downloaded, setDownloaded] = useState(false);
  const isChange = kind === "change";
  const records = isChange ? changeRecords(selected) : issueRecords(selected);
  const titleId = useId();
  const dynamicId = useId();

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
    anchor.download = `xpectra-${isChange ? "eco-17" : "issue-58"}-${selected.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  const report = (
    <article className={`${styles.panel} ${compact ? styles.compact : styles.fullPanel}`} aria-labelledby={titleId}>
      <div className={styles.toolbar}>
        <span><FileText size={15} aria-hidden="true" /> {isChange ? "ECO-17" : "ISSUE-58"}</span>
        <span className={styles.draft}>Illustrative draft</span>
      </div>
      <div className={styles.reportHeader}>
        <div className={styles.documentPath}>US-1 <span>/</span> B16 <ArrowRight size={12} aria-hidden="true" /> B17</div>
        <h3 id={titleId}>{isChange ? "Can we reuse the earlier test?" : "Does the earlier approval apply?"}</h3>
        <p>{isChange ? "Connector seating · TE 1746062-1" : "Decorative label · 1.4 mm observed offset"}</p>
      </div>

      <ScenarioPicker scenarios={scenarios} selected={selected} onChange={select} kind={kind} />

      <div className={styles.findings} aria-live="polite" aria-atomic="true" id={dynamicId}>
        <div className={`${styles.finding} ${styles[selected.tone]}`}>
          <div className={styles.findingTop}>
            <span className={styles.findingId}>{isChange ? "T3 · Connector seating" : "ISSUE-58 · Disposition"}</span>
            <span className={styles.status}><span aria-hidden="true" />{selected.status}</span>
          </div>
          <h4>{selected.title}</h4>
          <p>{selected.explanation}</p>
          {!compact && (
            <div className={styles.nextStep}>
              <span>Proposed next step</span>
              <p>{selected.nextStep}</p>
              <dl><dt>Suggested owner</dt><dd>{selected.owner}</dd></dl>
            </div>
          )}
          <div className={styles.references} aria-label="Supporting records">
            {selected.references.map(reference => {
              const record = kind === "issue" && (reference.startsWith("SPEC-7") || reference.includes("applicability record") || reference.startsWith("Current specification"))
                ? "CURRENT-SPEC" : reference.split(" · ")[0];
              return compact ? <span key={reference}>{reference}</span> : <a key={reference} href={`#${kind}-${record.toLowerCase()}`}>{reference}</a>;
            })}
          </div>
        </div>
        <div className={styles.unchanged}>
          <span className={styles.stableIcon} aria-hidden="true"><Minus size={13} /></span>
          <div>
            <h4>{isChange ? "T8 · Display formatting" : "ISSUE-58 · Recorded observation"}</h4>
            <p>{isChange ? "Reuse candidate. Same simulation, UI build and criterion." : "1.4 mm offset on B17. Quality decision remains open."}</p>
          </div>
          <span className={styles.unchangedLabel}>Unchanged</span>
        </div>
      </div>

      <div className={styles.reportFooter}>
        {compact ? (
          <>
            <span>Human decision pending</span>
            <Link href="/review#change-review">Inspect the records <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </>
        ) : (
          <>
            <p>No approval is supplied. The reviewer records the decision.</p>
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
    <section id={isChange ? "change-review" : "issue-disposition"} className={styles.example} aria-labelledby={`${kind}-heading`}>
      <div className={styles.exampleHeading}>
        <p className="eyebrow">{isChange ? "01 / Engineering change review" : "02 / Recurring issue disposition"}</p>
        <h2 id={`${kind}-heading`}>{isChange ? "One changed fact. A different conclusion." : "A familiar issue can need a new decision."}</h2>
        <p>{isChange
          ? "Choose what the receiving record tells us. Follow the effect on connector seating while the independent display test stays unchanged."
          : "The measured label offset stays at 1.4 mm. Change which specification applies and inspect whether the earlier disposition is relevant."}</p>
      </div>
      <div className={styles.fullLayout}>
        <Records records={records} kind={kind} />
        <div className={styles.output}>{report}
          <p className={styles.scope}>{isChange
            ? "The supplier notice is public. Builds, tests and receiving records are fictional. This review covers two supplied claims and provides no release authorization."
            : "All records are fictional. This example covers decorative-label position. It establishes no functional fault, approved rework method or waiver."}</p>
        </div>
      </div>
    </section>
  );
}

export function ReviewPreview({ compact = false }: { compact?: boolean }) {
  if (compact) return <ExampleReview compact kind="change" />;
  return <><ExampleReview kind="change" /><ExampleReview kind="issue" /></>;
}
