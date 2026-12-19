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
  { Icon: FileStack, title: "Identify the tested build", body: "Record the unit or lot and hardware revision, plus firmware and test-script versions where relevant. Keep the fixture, calibration and test conditions with the result." },
  { Icon: ListChecks, title: "Review what changed", body: "Compare the supplied BOM or drawing revisions, supplier notice and acceptance criteria. List confirmed changes, missing records and questions about retesting." },
  { Icon: FileOutput, title: "Prepare the build review", body: "Draft the test summary and open-issue list: what failed, what was checked, and what still needs verification. The engineer reviews the findings and assigns the next action." },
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
            <h1 id="hero-title">AI for hardware<br />development<span>.</span></h1>
            <p className={styles.description}>Board bring-up notes. BOM changes. Test logs. We’re building AI tools to turn the records from your bench and builds into debug summaries, engineering change reviews and test reports—with the relevant revisions and checks still to complete.</p>
            <div className={styles.actions}>
              <Link href="/review#test-comparison" className="btn btn-primary">See a test comparison <ArrowRight size={17} aria-hidden /></Link>
              <a href="#workflows" className="btn btn-secondary">Explore the engineering work <ArrowDown size={16} aria-hidden /></a>
            </div>
            <div className={styles.availability}><span aria-hidden="true" />Three worked examples with downloadable reports.</div>
          </div>
          <div className={styles.graphic}><ReviewPreview compact /></div>
        </div>
        <div className={`shell ${styles.heroFooter}`}>
          <p>For US commercial hardware teams</p>
          <span>Electrical &amp; mechanical</span><span>Firmware</span><span>Test &amp; validation</span>
        </div>
      </section>
      <WorkflowExplorer />
      <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
        <div className="shell">
          <div className={styles.processHeading}>
            <div><p className="eyebrow">Planned engineering tools</p><h2 id="process-title" className="section-title">Know what changed<br />before the next build.</h2></div>
            <p className="section-copy">Rev B has a component substitution. The firmware has changed. The earlier test used a different fixture. The planned tools compare the supplied records and draft the review questions: which results still apply, and what needs another check?</p>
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
            <div><span className={styles.smallLabel}>Planned setup</span><h3>Start with logs, BOMs and test results.</h3></div>
            <p>The first release is planned around files your team already produces: exported measurements, bring-up notes, bill of materials (BOM) revisions and change records. Your data acquisition, CAD and analysis tools stay in place. Supported formats and assistant requirements will be published after testing.</p>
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
