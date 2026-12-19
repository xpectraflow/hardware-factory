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
  { Icon: FileStack, title: "Start with the records", body: "A change note, the applicable requirement and the result from the previous build." },
  { Icon: ListChecks, title: "Inspect each finding", body: "Follow the source, compare the revisions and resolve the facts that are missing." },
  { Icon: FileOutput, title: "Hand off a decision", body: "Export a review with the evidence, open questions and a place for the owner’s decision." },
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
            <h1 id="hero-title">AI workflows for<br /> hardware teams<span>.</span></h1>
            <p className={styles.description}>We’re building workflows that turn engineering records into change reviews and issue dispositions your team can inspect, edit and use.</p>
            <div className={styles.actions}>
              <Link href="/review" className="btn btn-primary">Inspect an example <ArrowRight size={17} aria-hidden /></Link>
              <a href="#workflows" className="btn btn-secondary">Explore workflows <ArrowDown size={16} aria-hidden /></a>
            </div>
            <div className={styles.availability}><span aria-hidden="true" />Two interactive examples. No account needed.</div>
          </div>
          <div className={styles.graphic}><ReviewPreview compact /></div>
        </div>
        <div className={`shell ${styles.heroFooter}`}>
          <p>For US commercial hardware teams</p>
          <span>Product engineering</span><span>Manufacturing</span><span>Validation</span>
        </div>
      </section>
      <WorkflowExplorer />
      <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
        <div className="shell">
          <div className={styles.processHeading}>
            <div><p className="eyebrow">The review process</p><h2 id="process-title" className="section-title">From a source record<br />to the next decision.</h2></div>
            <p className="section-copy">The examples show the handoff we’re designing. Your engineer can challenge a finding without reconstructing an AI conversation.</p>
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
            <div><span className={styles.smallLabel}>Planned delivery</span><h3>Inside an assistant your team already approves.</h3></div>
            <p>Versioned workflow packages with scripts, checks and report templates. Claude is the first planned environment. ChatGPT support depends on compatibility testing.</p>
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
