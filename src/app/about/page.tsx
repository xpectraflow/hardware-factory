import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, CircuitBoard, FileDiff, ListChecks } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, organization, pageMetadata, website, about as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

const workflows = [
  { Icon: CircuitBoard, title: "Board bring-up", description: "Reproduction steps, board revisions and open checks." },
  { Icon: FileDiff, title: "Engineering changes", description: "Changed parts, applicable test evidence and retest scope." },
  { Icon: ListChecks, title: "Verification", description: "Requirements, test conditions and acceptance criteria." },
];

export default function AboutPage() {
  return (
    <main id="main-content" className={styles.page}>
      <StructuredData nodes={[
        { "@type": "AboutPage", name: page.title, description: page.description, url: absolute(page.path), about: { "@id": organization["@id"] }, isPartOf: { "@id": website["@id"] } },
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "About Xpectra" }]),
      ]} />
      <div className="shell">
        <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>About Xpectra</span></nav>

        <header className={styles.hero}>
          <div>
            <p className="eyebrow">About Xpectra</p>
            <h1>AI for hardware development.</h1>
            <p className={styles.lead}>Bring-up. Engineering changes. Verification.</p>
          </div>
          <dl className={styles.companyFacts}>
            <div><dt>Company</dt><dd>Spandra Labs Private Limited<small>Based in India</small></dd></div>
            <div><dt>Building for</dt><dd>US civilian commercial hardware teams</dd></div>
            <div><dt>Current stage</dt><dd><span className={styles.dot} aria-hidden="true" />Product preview</dd></div>
          </dl>
        </header>

        <section className={styles.section} aria-labelledby="building-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Planned workflows</p>
            <h2 id="building-title">Tools we’re building.</h2>
          </div>
          <div className={styles.workflows}>
            {workflows.map(({ Icon, title, description }) => (
              <article key={title}>
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={styles.available}>
            <div><span>Available now</span><h3>3 examples. 9 scenarios.</h3><p>Fictional records. Downloadable drafts. No live AI.</p></div>
            <div className={styles.exampleLinks}>
              <Link href="/review" className="btn btn-primary">Try the examples <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/evaluation">Evaluation method <ArrowUpRight size={14} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section id="data-handling" className={`${styles.section} ${styles.dataSection}`} aria-labelledby="data-title">
          <div className={styles.sectionIntro}>
            <h2 id="data-title">Data handling.</h2>
            <p>Examples run in your browser. No project uploads.</p>
          </div>
          <details className={styles.dataDetails}>
            <summary>Data and contact details <ChevronDown size={16} aria-hidden="true" /></summary>
            <dl>
              <div><dt>Example downloads</dt><dd>Predefined results from fictional records and linked public sources.</dd></div>
              <div><dt>Assistant exercises</dt><dd>If you use an exercise with an AI assistant, that provider processes it under your account settings.</dd></div>
              <div><dt>Planned delivery</dt><dd>Your team’s approved assistant. Permissions and data flow still need verification before release.</dd></div>
              <div><dt>Email</dt><dd>Business information only. Please leave out technical files and project records.</dd></div>
            </dl>
          </details>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div><p className="eyebrow">Talk engineering</p><h2 id="contact-title">What’s blocking your next build?</h2><p>Your company, role and recurring task. No technical attachments.</p></div>
          <a className="btn btn-primary" href="mailto:arush@xpectraflow.com?subject=Discuss%20a%20recurring%20engineering%20task">arush@xpectraflow.com <ArrowUpRight size={16} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  );
}
