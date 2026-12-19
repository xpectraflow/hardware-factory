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
        <div>
          <p className="eyebrow">Product preview / Example reviews</p>
          <h1 id="review-title">Inspect the work.<br />Follow the evidence.</h1>
          <p className={styles.intro}>Compare test runs, check evidence after a design change and review a recurring issue. Explore three examples with nine scenarios, then download the selected draft and its source records.</p>
          <nav className={styles.jumpLinks} aria-label="Example reviews">
            <a href="#test-comparison">01 Test comparison <ArrowDown size={14} aria-hidden="true" /></a>
            <a href="#change-review">02 Change review <ArrowDown size={14} aria-hidden="true" /></a>
            <a href="#issue-disposition">03 Issue disposition <ArrowDown size={14} aria-hidden="true" /></a>
          </nav>
        </div>
        <div className={styles.status}>
          <span className={styles.statusLabel}>What you are looking at</span>
          <h2>Illustrative expected outputs</h2>
          <p>These examples use predefined logic and supplied fictional records. No live AI or real test-data processing runs here. No customer results or model benchmark are represented.</p>
          <span className={styles.statusVersion}>Example release 1.1 · 19 December 2026</span>
        </div>
      </section>
      <ReviewPreview />
      <section className={styles.next} aria-labelledby="next-title">
        <div>
          <p className="eyebrow">What would count as evidence</p>
          <h2 id="next-title">The next test is an unseen case.</h2>
          <p>A good demonstration makes a decision inspectable. A useful product also needs to handle unfamiliar records, avoid false conclusions and reduce total review effort.</p>
        </div>
        <Link href="/evaluation" className="btn btn-secondary">Read the evaluation method <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
