import Link from "next/link";
import { ArrowDown, ArrowRight, FileStack, ListChecks, FileOutput } from "lucide-react";
import { ReviewPreview } from "@/components/review-preview";
import { WorkflowExplorer } from "@/components/workflow-explorer";
import { SampleDraft } from "@/components/sample-draft";
import { Evaluation } from "@/components/evaluation";
import { Plans, Questions } from "@/components/plans";
import { Guides } from "@/components/guides";
import { StructuredData } from "@/components/structured-data";
import { absolute, home, pageMetadata, website } from "@/lib/site";
import styles from "./home.module.css";

export const metadata = pageMetadata(home);

const steps = [
  { Icon: FileStack, title: "Capture the configuration", body: "Unit, hardware revision, firmware build, fixture and calibration." },
  { Icon: ListChecks, title: "Check the change", body: "Compare BOM revisions, supplier notices and acceptance criteria." },
  { Icon: FileOutput, title: "Prepare the handoff", body: "Test evidence, open issues and retest scope. Your engineer decides." },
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
            <p className={`eyebrow ${styles.product}`}><span className={styles.datum} aria-hidden="true" />Hardware Factory <span className={styles.previewLabel}>Product preview</span></p>
            <h1 id="hero-title">AI for hardware{" "}<br />development<span>.</span></h1>
            <p className={styles.description}>Review drafts for ECOs, test runs and recurring issues. From your records. Your engineer signs off.</p>
            <div className={styles.actions}>
              <Link href="/review#test-comparison" className="btn btn-primary">Try an example <ArrowRight size={17} aria-hidden /></Link>
              <a href="#access" className="btn btn-secondary">Get early access <ArrowDown size={16} aria-hidden /></a>
            </div>
            <div className={styles.availability}><span aria-hidden="true" />3 worked examples · Run them in ChatGPT or Claude</div>
          </div>
          <div className={styles.graphic}><ReviewPreview compact /></div>
        </div>
        <div className={`shell ${styles.heroFooter}`}>
          <p>For US commercial hardware teams</p>
          <span>Electrical &amp; mechanical</span><span>Firmware</span><span>Test &amp; validation</span>
        </div>
      </section>
      <WorkflowExplorer />
      <SampleDraft />
      <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
        <div className="shell">
          <div className={styles.processHeading}>
            <div><p className="eyebrow">How it works</p><h2 id="process-title" className="section-title">Before the next build.</h2></div>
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
            <div><span className={styles.smallLabel}>Setup</span><h3>Your tools stay.</h3></div>
            <p>Start with exported logs, BOMs, supplier notices and test results. No integration project.</p>
            <Link href="/about#data-handling">Setup details <ArrowRight size={15} aria-hidden /></Link>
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
