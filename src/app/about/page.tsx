import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Box, ChevronDown, ClipboardCheck, Factory, Mail, PencilRuler } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, founder, organization, pageMetadata, website, about as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

const workflows = [
  { Icon: PencilRuler, title: "Design", description: "Trade studies, design review packets, drawing, BOM and schematic checks." },
  { Icon: Box, title: "Simulate", description: "FEA and thermal setup, margin tables, tolerance stack-ups." },
  { Icon: ClipboardCheck, title: "Test", description: "DVP&R, test procedures, pytest and HIL scripts, test reports." },
  { Icon: Factory, title: "Build", description: "ECO impact, supplier PCNs, NCR dispositions for MRB." },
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
            <h1>AI for every stage of the build.</h1>
            <p className={styles.lead}>We build AI workflows for design, simulation, test and build. Your engineers run them in the assistant they already use.</p>
          </div>
          <dl className={styles.companyFacts}>
            <div><dt>Company</dt><dd>Spandra Labs Private Limited<small>Xpectra is our product. Based in India.</small></dd></div>
            <div><dt>Building for</dt><dd>US civilian commercial hardware teams</dd></div>
            <div><dt>Calls</dt><dd>US Eastern and Pacific hours</dd></div>
            <div><dt>Stage</dt><dd><span className={styles.dot} aria-hidden="true" />Product preview · early access open</dd></div>
          </dl>
        </header>

        <section id="team" className={styles.section} aria-labelledby="team-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Team</p>
            <h2 id="team-title">Who you’ll talk to.</h2>
          </div>
          <article className={styles.person}>
            <Image src="/team/arush-kumar-singh.jpg" alt={`${founder.name}, ${founder.jobTitle} of Xpectra`} width={160} height={160} className={styles.photo} />
            <div>
              <h3>{founder.name}</h3>
              <p className={styles.role}>{founder.jobTitle}</p>
              <p>Previously at ButterCut AI, GalaxEye and Nabhdrishti Aerospace. Built high-availability sensor-data infrastructure for test environments before starting Xpectra.</p>
              <div className={styles.personLinks}>
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
                <a href="mailto:arush@xpectraflow.com?subject=Xpectra"><Mail size={14} aria-hidden="true" />arush@xpectraflow.com</a>
              </div>
            </div>
          </article>
        </section>

        <section className={styles.section} aria-labelledby="building-title">
          <div className={styles.sectionIntro}>
            <p className="eyebrow">Workflows</p>
            <h2 id="building-title">What we’re building.</h2>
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
            <div><span>Try it now</span><h3>5 worked examples.</h3><p>Trade study, FEA, DVT, ECO and NCR. Run them in ChatGPT or Claude.</p></div>
            <div className={styles.exampleLinks}>
              <Link href="/review" className="btn btn-primary">Try the examples <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/evaluation">Evaluation method <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section id="data-handling" className={`${styles.section} ${styles.dataSection}`} aria-labelledby="data-title">
          <div className={styles.sectionIntro}>
            <h2 id="data-title">Data handling.</h2>
            <p>Examples run in your browser. Your engineering files never come to us.</p>
          </div>
          <details className={`${styles.dataDetails} disclosure`}>
            <summary>Data and contact details <ChevronDown size={16} aria-hidden="true" /></summary>
            <dl>
              <div><dt>Example downloads</dt><dd>Generated in your browser from fictional records and one linked public supplier notice.</dd></div>
              <div><dt>Assistant prompts</dt><dd>If you paste a prompt into ChatGPT or Claude, that provider processes it under your account settings.</dd></div>
              <div><dt>Your engineering files</dt><dd>Never send them to us. Workflows run in your own approved assistant, on your account.</dd></div>
              <div><dt>Early-access requests</dt><dd>You send them from your own email. We use them only to reply. <Link href="/privacy">Privacy policy</Link></dd></div>
            </dl>
          </details>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div><p className="eyebrow">Talk to us</p><h2 id="contact-title">Which job does your team repeat?</h2><p>Tell us the job and your assistant. No engineering details. We reply within one business day.</p></div>
          <div className={styles.contactActions}>
            <Link className="btn btn-primary" href="/#access">Request early access <ArrowRight size={16} aria-hidden="true" /></Link>
            <a href="mailto:arush@xpectraflow.com?subject=Xpectra">arush@xpectraflow.com <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
    </main>
  );
}
