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
        breadcrumbs([{ path: "/", title: "Home" }, { path: page.path, title: "Worked examples" }]),
      ]} />
      <Link href="/" className={styles.back}><ArrowLeft size={14} aria-hidden="true" /> Back to Xpectra</Link>
      <section className={styles.hero} aria-labelledby="review-title">
        <p className="eyebrow">Worked examples</p>
        <h1 id="review-title">Simulate. Test. Build.</h1>
        <p className={styles.intro}>Change one record. See what the evidence supports.</p>
        <nav className={styles.jumpLinks} aria-label="Example reviews">
          <a href="#sim-review"><span>01</span> FEA review <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#dvt-coverage"><span>02</span> DVT coverage <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#eco-impact"><span>03</span> ECO impact <ArrowDown size={14} aria-hidden="true" /></a>
          <a href="#ncr-disposition"><span>04</span> NCR disposition <ArrowDown size={14} aria-hidden="true" /></a>
        </nav>
        <p className={styles.disclosure}>Fictional records · Copy any example into ChatGPT or Claude · Design stage: <Link href="/example">sensor trade study</Link></p>
      </section>
      <ReviewPreview />
      <section className={styles.next} aria-labelledby="next-title">
        <div>
          <h2 id="next-title">Want this workflow for your team?</h2>
          <p>Join early access. We send the workflow; you run it in your own assistant.</p>
        </div>
        <div className={styles.nextActions}>
          <Link href="/#access" className="btn btn-primary">Request early access <ArrowRight size={15} aria-hidden="true" /></Link>
          <Link href="/evaluation" className={styles.textLink}>Evaluation method <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
