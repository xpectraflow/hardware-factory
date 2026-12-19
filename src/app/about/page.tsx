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
            <h1>Building AI workflows for hardware teams.</h1>
            <p className={styles.lead}>Xpectra is a product of Spandra Labs Private Limited, based in India. We’re developing workflow software for US civilian commercial hardware teams.</p>
          </div>
          <dl className={styles.companyFacts}>
            <div><dt>Company</dt><dd>Spandra Labs Private Limited</dd></div>
            <div><dt>Product</dt><dd>Xpectra</dd></div>
            <div><dt>Current stage</dt><dd><span className={styles.dot} aria-hidden="true" />Product preview</dd></div>
            <div><dt>First workflows</dt><dd>Engineering change review<br />Recurring issue disposition</dd></div>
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
          <p className={styles.note}>These repositories document earlier engineering work. Customer outcomes for the new workflow product will be published only when measured and confirmed.</p>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="building-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">The work ahead</p>
            <h2 id="building-title">From supplied records to an engineering decision.</h2>
            <p>The planned product combines source references, executable checks and model assistance to prepare an editable artifact. An engineer checks the reasoning and owns the decision.</p>
          </div>
          <div className={styles.stageList}>
            <div><span>Available now</span><h3>Examples you can inspect</h3><p>Explore fictional change reviews and issue dispositions, download their expected outputs, and work through the sensor scorecard.</p><Link href="/review">Inspect example reviews <ArrowRight size={16} aria-hidden="true" /></Link></div>
            <div><span>In development</span><h3>A maintained workflow package</h3><p>Delivery inside a customer’s approved assistant is planned. Supported environments, file formats and setup steps will be published after testing.</p><Link href="/evaluation">Read the evaluation method <ArrowRight size={16} aria-hidden="true" /></Link></div>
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
            <p>A workflow package running in an approved assistant would use that provider’s processing environment. Its permissions, scripts, external connections and data handling will need testing before release. This is a proposed delivery model.</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby="teams-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Who we’re building for</p>
            <h2 id="teams-title">US commercial product teams with recurring engineering work.</h2>
          </div>
          <div className={styles.bodyCopy}>
            <p>Our initial focus is appliances, beverage equipment, connected consumer products and ordinary commercial equipment. The intended users prepare change reviews, resolve recurring issues and share evidence with another engineering discipline.</p>
            <p>We are based in India. The initial offer excludes defense, aerospace, controlled and mixed-use programs. Those boundaries describe our intended service scope and provide no legal determination about a customer or its data.</p>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div><p className="eyebrow">Business inquiries</p><h2 id="contact-title">Talk to Xpectra.</h2><p>Tell us your company, team role and the type of review you repeat. Please leave out project details and technical attachments.</p></div>
          <div className={styles.contactLinks}>
            <a className="btn btn-primary" href="mailto:arush@xpectraflow.com?subject=Xpectra%20business%20inquiry">Email Xpectra <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className={styles.email} href="mailto:arush@xpectraflow.com">arush@xpectraflow.com</a>
            <a className={styles.github} href="https://github.com/xpectraflow" target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />Xpectra on GitHub</a>
          </div>
        </section>
      </div>
    </main>
  );
}
