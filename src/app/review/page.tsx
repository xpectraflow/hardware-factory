import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { ReviewPreview } from "@/components/review-preview";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { absolute, pageMetadata, website, review as page } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = pageMetadata(page);

export default function ReviewPage() {
  return (
    <main id="main-content" className={`shell ${styles.page}`}>
      <StructuredData nodes={[
        { "@type": "WebPage", name: page.title, url: absolute(page.path), description: page.description, isPartOf: { "@id": website["@id"] } },
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "Example reviews" }]),
      ]} />
      <Link href="/" className={styles.back}><ArrowLeft size={14} aria-hidden="true" /> Back to Xpectra</Link>
      <section className={styles.hero} aria-labelledby="review-title">
        <p className="eyebrow">Interactive examples</p>
        <h1 id="review-title">Test runs. ECOs. Open issues.</h1>
        <p className={styles.intro}>Change one record. See what the evidence supports.</p>
        <nav className={styles.jumpLinks} aria-label="Example reviews">
          <a href="#test-comparison"><span>01</span> Test comparison <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#change-review"><span>02</span> Change review <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#issue-disposition"><span>03</span> Issue disposition <ArrowDown size={14} aria-hidden="true" /></a>
        </nav>
        <p className={styles.disclosure}>Predefined examples · No live AI</p>
      </section>
      <ReviewPreview />
      <section className={styles.next} aria-labelledby="next-title">
        <h2 id="next-title">Next: test on unseen cases.</h2>
        <Link href="/evaluation" className="btn btn-secondary">Evaluation method <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
