import Link from "next/link";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, pageMetadata, website, terms as page } from "@/lib/site";
import styles from "../legal.module.css";

export const metadata = pageMetadata(page);

const sections: [string, React.ReactNode][] = [
  ["This website", "The site describes products Spandra Labs Private Limited is building under the Xpectra name. By using it, you accept these terms."],
  ["Examples are illustrative", "The worked examples, scenarios, scripts and downloadable drafts use fictional records and one public supplier notice. They are not engineering advice, approvals, analysis or test results, or certifications. Draft scripts have not been executed. Your engineers remain responsible for every engineering decision."],
  ["Assistant prompts", "You may paste the prompts into an assistant you are permitted to use. Check its output against your own records. We are not responsible for third-party assistants or what they produce."],
  ["Using our content", "You may download and share the examples and guides for evaluation and internal training, with attribution. Do not present them as your own product or as Xpectra results on your hardware."],
  ["Links to other sites", "Links such as the TE Connectivity supplier notice are provided for reference. We do not control those sites."],
  ["No warranty", "The website and its content are provided as is, without warranties of any kind, to the extent the law allows."],
  ["Limits of liability", "To the extent the law allows, Spandra Labs Private Limited is not liable for indirect or consequential losses arising from use of this website."],
  ["Early access", "Early-access workflows are provided for evaluation, as is. You run them in your own approved assistant. Do not send us engineering files, project details or controlled information. Any paid service will have its own written terms."],
  ["Changes and contact", <>We will update this page and its effective date when these terms change. Questions go to <a href="mailto:arush@xpectraflow.com?subject=Website%20terms">arush@xpectraflow.com</a>.</>],
];

export default function TermsPage() {
  return (
    <main id="main-content" className={`shell ${styles.page}`}>
      <StructuredData nodes={[
        { "@type": "WebPage", name: page.title, description: page.description, url: absolute(page.path), isPartOf: { "@id": website["@id"] } },
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "Website terms" }]),
      ]} />
      <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Website terms</span></nav>
      <header className={styles.header}>
        <p className="eyebrow">Legal</p>
        <h1>Website terms of use</h1>
        <p>Effective 19 December 2026</p>
      </header>
      <div className={styles.body}>
        {sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <p className={styles.note}>See also the <Link href="/privacy">privacy policy</Link>.</p>
      </div>
    </main>
  );
}
