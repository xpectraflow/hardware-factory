import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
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
        <p className={styles.disclosure}>Fictional records · Copy any example into ChatGPT or Claude</p>
      </section>
      <ReviewPreview />
      <section className={styles.next} aria-labelledby="next-title">
        <div>
          <h2 id="next-title">Want this on your own ECO?</h2>
          <p>Design partners get one review drafted from their records. NDA first.</p>
        </div>
        <div className={styles.nextActions}>
          <Link href="/#access" className="btn btn-primary">Request early access <ArrowRight size={15} aria-hidden="true" /></Link>
          <Link href="/evaluation" className={styles.textLink}>Evaluation method <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
