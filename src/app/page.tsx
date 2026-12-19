import Link from "next/link";
import { ArrowDown, ArrowRight, ListChecks, MessageSquare, PenLine, ShieldCheck } from "lucide-react";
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
  { Icon: ListChecks, title: "Pick the job", body: "FEA review, DVT plan, ECO impact or MRB disposition." },
  { Icon: MessageSquare, title: "Run it in your assistant", body: "ChatGPT or Claude, the one IT approved. No connector." },
  { Icon: ShieldCheck, title: "Checks run first", body: "Rev match, units, worst case and superseded sources." },
  { Icon: PenLine, title: "Your RE signs", body: "Open items stay open. Nothing is approved for you." },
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
            <p className={`eyebrow ${styles.product}`}><span className={styles.datum} aria-hidden="true" />Design · Simulation · Test · Build <span className={styles.previewLabel}>Product preview</span></p>
            <h1 id="hero-title">AI for hardware{" "}<br />development<span>.</span></h1>
            <p className={styles.description}>Trade studies, sim reviews, test plans, ECOs and MRB dispositions. In the ChatGPT or Claude you already approved. Your responsible engineer signs.</p>
            <div className={styles.actions}>
              <a href="#workflows" className="btn btn-primary">See the workflows <ArrowDown size={16} aria-hidden /></a>
              <a href="#access" className="btn btn-secondary">Get early access</a>
            </div>
            <div className={styles.availability}><span aria-hidden="true" />5 worked examples · Your files never come to us</div>
          </div>
          <div className={styles.graphic}><ReviewPreview compact /></div>
        </div>
        <div className={`shell ${styles.heroFooter}`}>
          <p>For US commercial hardware teams</p>
          <span>Systems</span><span>Mechanical</span><span>Electrical &amp; firmware</span><span>Test &amp; quality</span><span>Manufacturing</span>
        </div>
      </section>
      <WorkflowExplorer />
      <SampleDraft />
      <section id="how-it-works" className={`section ${styles.process}`} aria-labelledby="process-title">
        <div className="shell">
          <div className={styles.processHeading}>
            <div><p className="eyebrow">How it works</p><h2 id="process-title" className="section-title">Your tools stay.<br />Your files stay.</h2></div>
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
            <div><span className={styles.smallLabel}>Setup</span><h3>No integration project.</h3></div>
            <p>Export what you already have: drawings, sim reports, BOMs, DVP&amp;Rs, NCRs. Your files go to your assistant, never to us.</p>
            <Link href="/about#data-handling">Data handling <ArrowRight size={15} aria-hidden /></Link>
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
