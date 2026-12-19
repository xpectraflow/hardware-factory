import Link from "next/link";
import { ArrowDown, ArrowRight, FileStack, ListChecks, FileOutput, ArrowUpRight } from "lucide-react";
import { ReviewPreview } from "@/components/review-preview";
import { WorkflowExplorer } from "@/components/workflow-explorer";
import { Evaluation } from "@/components/evaluation";
import { Plans, Questions } from "@/components/plans";
import { Guides } from "@/components/guides";
import { StructuredData } from "@/components/structured-data";
import { absolute, home, pageMetadata, website } from "@/lib/site";
import styles from "./home.module.css";

export const metadata = pageMetadata(home);

const steps = [
  { Icon: FileStack, title: "Identify the test setup", body: "Bring the run ID, hardware and firmware revisions, fixture, calibration record and test conditions alongside the results." },
  { Icon: ListChecks, title: "Check the comparison", body: "Check units, calibration and applicable limits. Show what changed between runs and which missing records prevent a conclusion." },
  { Icon: FileOutput, title: "Prepare the report", body: "Put the results, calculations and open questions in an editable report. The engineer checks the findings and records the next action." },
];

export default function Home() {
  return (
    <main id="main-content">
      <StructuredData nodes={[{
        "@type": "WebPage",
        name: home.title, url: absolute(home.path), description: home.description,
        isPartOf: { "@id": website["@id"] },
      }]} />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`shell ${styles.heroLayout}`}>
          <div className={styles.copy}>
            <p className={`eyebrow ${styles.product}`}><span aria-hidden="true" />Hardware Factory <span className={styles.previewLabel}>Product preview</span></p>
            <h1 id="hero-title">AI for test reports<br />and design reviews<span>.</span></h1>
            <p className={styles.description}>Hardware changes. Analysis scripts and test reports need to keep up. We’re building AI tools that compare test runs, check which revision a result belongs to, and prepare reports your engineers can review.</p>
            <div className={styles.actions}>
              <Link href="/review#test-comparison" className="btn btn-primary">See a test comparison <ArrowRight size={17} aria-hidden /></Link>
              <a href="#workflows" className="btn btn-secondary">Explore engineering tasks <ArrowDown size={16} aria-hidden /></a>
            </div>
            <div className={styles.availability}><span aria-hidden="true" />Three worked examples with downloadable reports.</div>
          </div>
          <div className={styles.graphic}><ReviewPreview compact /></div>
        </div>
        <div className={`shell ${styles.heroFooter}`}>
          <p>For US commercial hardware teams</p>
          <span>Hardware</span><span>Firmware</span><span>Test &amp; validation</span>
        </div>
      </section>
      <WorkflowExplorer />
      <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
        <div className="shell">
          <div className={styles.processHeading}>
            <div><p className="eyebrow">Planned report preparation</p><h2 id="process-title" className="section-title">Keep the test setup<br />with the test result.</h2></div>
            <p className="section-copy">A plot needs context: what was tested, how it was measured, and which conditions changed. The planned tools will carry those details into the report and identify missing setup, revision and calibration records.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map(({ Icon, title, body }, index) => (
              <li key={title}>
                <div className={styles.stepHeading}><Icon size={22} strokeWidth={1.55} aria-hidden /><h3>{title}</h3><span aria-hidden>0{index + 1}</span></div>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.delivery}>
            <div><span className={styles.smallLabel}>Planned setup</span><h3>Start with your existing exports.</h3></div>
            <p>The first release is planned around exported test logs, analysis results and change records. Your DAQ and existing analysis scripts stay in place. Supported formats and assistant requirements will be published after testing.</p>
            <Link href="/about#data-handling">Setup and data handling <ArrowUpRight size={15} aria-hidden /></Link>
          </div>
        </div>
      </section>
      <Evaluation />
      <Plans />
      <Guides />
      <Questions />
    </main>
  );
}
