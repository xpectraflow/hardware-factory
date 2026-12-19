import Link from "next/link";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, pageMetadata, website, privacy as page } from "@/lib/site";
import styles from "../legal.module.css";

export const metadata = pageMetadata(page);

const sections: [string, React.ReactNode][] = [
  ["Who we are", <>Xpectra is a product of Spandra Labs Private Limited, a company based in India. Questions about privacy go to <a href="mailto:arush@xpectraflow.com?subject=Privacy">arush@xpectraflow.com</a>.</>],
  ["What this website collects", "The site has no accounts, uploads, cookies, analytics or advertising trackers. Our host, Vercel, processes standard request data such as IP address, browser type and the pages requested to deliver and protect the site."],
  ["Early-access requests and email", "The early-access form builds an email on your device. Nothing is sent until you send it from your own email account. When you write to us, we receive your name, work email, company, role and the choices you make, and use them to reply and plan early access. Our mailbox is hosted by Zoho Mail."],
  ["Worked examples and assistant prompts", "Examples and downloads are generated in your browser from fictional records. If you paste a prompt into ChatGPT, Claude or another assistant, that provider processes it under your account settings and its own policy."],
  ["Engineering files", "We do not accept engineering files, drawings, models, test data or project details. Workflows run in your own approved assistant. If something is sent to us anyway, we do not open or forward it, and we delete it."],
  ["Sharing", "We do not sell personal information or share it for advertising. We share it only with the providers that host this site and our email, or when the law requires it."],
  ["Retention and your choices", <>We keep correspondence while it is useful for the conversation or an engagement, then delete it. Email <a href="mailto:arush@xpectraflow.com?subject=Privacy%20request">arush@xpectraflow.com</a> to access, correct or delete what we hold about you.</>],
  ["Changes", "We will update this page and its effective date when our practices change."],
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className={`shell ${styles.page}`}>
      <StructuredData nodes={[
        { "@type": "WebPage", name: page.title, description: page.description, url: absolute(page.path), isPartOf: { "@id": website["@id"] } },
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "Privacy policy" }]),
      ]} />
      <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Privacy policy</span></nav>
      <header className={styles.header}>
        <p className="eyebrow">Legal</p>
        <h1>Privacy policy</h1>
        <p>Effective 19 December 2026</p>
      </header>
      <div className={styles.body}>
        {sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <p className={styles.note}>See also the <Link href="/terms">website terms</Link> and how the examples <Link href="/about#data-handling">handle data</Link>.</p>
      </div>
    </main>
  );
}
