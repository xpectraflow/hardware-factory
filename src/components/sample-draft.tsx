"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { changeScenarios, reviewExamples, reviewMarkdown } from "@/lib/review-examples";
import styles from "./sample-draft.module.css";

const example = reviewExamples.change;
const scenario = changeScenarios.find(item => item.id === "changed")!;

export function SampleDraft() {
  const [downloaded, setDownloaded] = useState(false);

  function download() {
    const url = URL.createObjectURL(new Blob([reviewMarkdown("change", scenario)], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `xpectra-${example.downloadPrefix}-${scenario.id}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true);
  }

  return (
    <section id="output" className={`section ${styles.section}`} aria-labelledby="output-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.copy}>
          <p className="eyebrow">The output</p>
          <h2 id="output-title" className="section-title">A packet your RE can sign.</h2>
          <ul>
            <li><Check size={16} aria-hidden="true" />Finding, action item and owner.</li>
            <li><Check size={16} aria-hidden="true" />Every claim tied to a record ID.</li>
            <li><Check size={16} aria-hidden="true" />Blank RE sign-off. Nothing approved for you.</li>
          </ul>
          <div className={styles.actions}>
            <button type="button" className="btn btn-primary" onClick={download}>
              {downloaded ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
              {downloaded ? "Downloaded .md" : "Download sample draft"}
            </button>
            <Link href="/review#eco-impact" className="btn btn-secondary">Open the ECO example <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <span className="sr-only" role="status">{downloaded ? "Downloaded the ECO-17 sample draft as Markdown." : ""}</span>
        </div>

        <figure className={styles.paper} aria-label="Sample ECO impact assessment, ECO-17">
          <div className={styles.paperTop}>
            <span>{example.markdownTitle}</span>
            <span className={styles.stamp}>Draft</span>
          </div>
          <p className={styles.scope}>Countertop appliance A · US-1 · {example.from} → {example.to}</p>
          <div className={styles.finding}>
            <span className={styles.status}>{scenario.status}</span>
            <h3>{scenario.title}</h3>
            <p>{scenario.explanation}</p>
          </div>
          <dl className={styles.fields}>
            <div><dt>Action item</dt><dd>{scenario.nextStep.split(". ")[0]}.</dd></div>
            <div><dt>Owner</dt><dd>{scenario.owner}</dd></div>
            <div><dt>Records</dt><dd className={styles.refs}>{scenario.references.map(reference => <code key={reference}>{reference}</code>)}</dd></div>
            <div><dt>Unchanged</dt><dd>{example.stableTitle}: reuse candidate</dd></div>
          </dl>
          <div className={styles.signoff} aria-label="Responsible engineer sign-off, blank">
            <span>RE</span><span>Decision</span><span>Date</span>
          </div>
          <figcaption>Fictional build records · public TE supplier notice PCN-26-268781</figcaption>
        </figure>
      </div>
    </section>
  );
}
