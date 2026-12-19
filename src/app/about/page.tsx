import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, FileCode2, Github } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, organization, pageMetadata, website, about as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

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
            <h1>Building AI for hardware engineering.</h1>
            <p className={styles.lead}>Xpectra is a product of Spandra Labs Private Limited, based in India. We’re building AI tools for US civilian commercial hardware teams: documenting board bring-up, reviewing component changes and preparing validation reports.</p>
          </div>
          <dl className={styles.companyFacts}>
            <div><dt>Company</dt><dd>Spandra Labs Private Limited</dd></div>
            <div><dt>Product</dt><dd>Xpectra</dd></div>
            <div><dt>Current stage</dt><dd><span className={styles.dot} aria-hidden="true" />Product preview</dd></div>
            <div><dt>Planned engineering work</dt><dd>Bring-up summaries<br />Change reviews<br />Validation reports</dd></div>
          </dl>
        </header>

        <section className={styles.section} aria-labelledby="background-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Engineering background</p>
            <h2 id="background-title">Software for working with test data.</h2>
            <p>Xpectra’s earlier work includes tools for reading measurement files and sending telemetry with its engineering context. Two public repositories make that work inspectable.</p>
          </div>
          <div className={styles.repositories}>
            <article className={styles.repository}>
              <FileCode2 size={26} strokeWidth={1.5} aria-hidden="true" />
              <p className={styles.language}>Rust · Python bindings</p>
              <h3>xpTDMS</h3>
              <p>A TDMS file library with reading, writing, metadata handling and test code. It addresses the details that determine whether an engineering file can be interpreted correctly.</p>
              <a href="https://github.com/xpectraflow/xpTDMS" target="_blank" rel="noopener noreferrer">Inspect the repository <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
            <article className={styles.repository}>
              <Braces size={26} strokeWidth={1.5} aria-hidden="true" />
              <p className={styles.language}>Python</p>
              <h3>Xpectra client</h3>
              <p>A client library for working with experiments, telemetry and events. Its source and examples show how the earlier platform represented and exchanged test records.</p>
              <a href="https://github.com/xpectraflow/xpectra-client" target="_blank" rel="noopener noreferrer">Inspect the repository <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
          </div>
          <p className={styles.note}>These repositories document earlier engineering work. The new product is at the preview stage. We have not measured customer time savings or completed a model benchmark.</p>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="building-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">The work ahead</p>
            <h2 id="building-title">Keep the tested build and setup with the result.</h2>
            <p>For a test comparison, you would supply exported logs, test setup, hardware and firmware revisions, calibration information and acceptance criteria. The planned output is an editable report that compares runs, references the source records and lists unresolved items.</p>
            <p>Scripts and calculations would check units, calibration status, sample rates and supplied limits. A model would draft the narrative. An engineer would verify the calculations and conclusions before approving the report. Existing analysis scripts and data acquisition tools would stay in place.</p>
          </div>
          <div className={styles.stageList}>
            <div><span>Available now</span><h3>Three examples. Nine scenarios.</h3><p>Inspect a test comparison, a change review and an issue disposition using fictional records. Each scenario has an expected report you can download and edit.</p><Link href="/review#test-comparison">Inspect the test comparison <ArrowRight size={16} aria-hidden="true" /></Link></div>
            <div><span>In development</span><h3>Bring-up notes, change reviews and test reports</h3><p>Planned tools would organize reproduction steps, compare supplied change records and prepare reports from test results. We will compare them with an engineer’s existing process and an experienced assistant user. Supported formats, assistant environments and setup steps will be published after testing.</p><Link href="/evaluation">Read the evaluation method <ArrowRight size={16} aria-hidden="true" /></Link></div>
          </div>
        </section>

        <section id="data-handling" className={styles.section} aria-labelledby="data-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Data handling</p>
            <h2 id="data-title">What happens on this website.</h2>
            <p>The public examples use supplied fictional records and linked public sources. They have no project-upload feature and do not run an AI model.</p>
          </div>
          <div className={styles.dataGrid}>
            <article><span className={styles.number}>01</span><h3>Example controls</h3><p>Scenario choices change the displayed example in your browser. Downloads contain the selected illustrative output. They are not reports generated from your company’s files.</p></article>
            <article><span className={styles.number}>02</span><h3>Your own assistant</h3><p>If you copy an educational exercise into an assistant, that provider processes it under your account and organization settings. The scorecard is a tool for recording your own assessment.</p></article>
            <article><span className={styles.number}>03</span><h3>Business contact</h3><p>Email opens your mail application. Send business questions only. Please keep designs, screenshots, customer records and other technical files out of correspondence with Xpectra.</p></article>
          </div>
          <div className={styles.futureData}>
            <span>Planned product delivery</span>
            <p>The planned product would work through a team’s approved assistant, whose provider would process the supplied records. Permissions, scripts, external connections and data handling will need testing before release. This is a proposed delivery model.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="teams-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Who we’re building for</p>
            <h2 id="teams-title">US commercial product teams with recurring engineering work.</h2>
          </div>
          <div className={styles.bodyCopy}>
            <p>Our initial focus is appliances, beverage equipment, connected consumer products and ordinary commercial equipment. The intended users work across electrical, mechanical, firmware and test engineering: recording bring-up findings, reviewing substitutions, comparing test runs and checking changes before the next build.</p>
            <p>We are based in India. The initial offer excludes defense, aerospace, controlled and mixed-use programs. Those boundaries describe our intended service scope and provide no legal determination about a customer or its data.</p>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div><p className="eyebrow">Business inquiries</p><h2 id="contact-title">What engineering task does your team repeat?</h2><p>Tell us your company, team role and whether the recurring work is a test report, change review or issue investigation. Please leave out project details and technical attachments.</p></div>
          <div className={styles.contactLinks}>
            <a className="btn btn-primary" href="mailto:arush@xpectraflow.com?subject=Discuss%20a%20recurring%20engineering%20task">Discuss an engineering task <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className={styles.email} href="mailto:arush@xpectraflow.com">arush@xpectraflow.com</a>
            <a className={styles.github} href="https://github.com/xpectraflow" target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />Xpectra on GitHub</a>
          </div>
        </section>
      </div>
    </main>
  );
}
