import { designReviewGuide } from "@/lib/posts";
import { absolute, example, pageMetadata, organization } from "@/lib/site";
import { StructuredData } from "@/components/structured-data";
import Link from "next/link";
import { ArrowLeft, ChevronDown, Download } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { assignment, checks, instructions, prompt } from "./exercise";
import { LineDiagram } from "./line-diagram";
import { Scorecard } from "./scorecard";
import { sources } from "@/lib/sources";
import styles from "./page.module.css";

export const metadata = pageMetadata(example);

export default function ExamplePage() {
  return (
    <main className={`shell ${styles.example}`} id="main-content">
      <StructuredData nodes={[{
        "@type": "LearningResource",
        name: example.title,
        url: absolute(example.path),
        description: example.description,
        learningResourceType: "Exercise",
        teaches: "How to evaluate AI engineering answers against a sensor specification",
        provider: { "@id": organization["@id"] },
        isAccessibleForFree: true,
      }]} />
      <Link href="/" className={styles.back}><ArrowLeft size={15} aria-hidden /> Back to home</Link>
      <section className={styles.hero} aria-labelledby="exercise-title">
        <div>
          <p className={`eyebrow ${styles.kicker}`}>AI engineering evaluation · S2 sensor review</p>
          <h1 id="exercise-title">Can the line run faster?</h1>
          <p className={styles.intro}>
            Two sensors, a fictional bottling line and a 3.60 mm travel limit. Paste the
            prompt into a fresh{" "}
            <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> or{" "}
            <a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Claude</a> chat, then use the ten-point scorecard to check its recommendation.
          </p>
          <div className={styles.actions}>
            <CopyButton text={prompt} label="Copy prompt" />
            <a className="btn btn-secondary" href="/example/s2-review.md" download>
              <Download size={16} aria-hidden /> Download .md
            </a>
          </div>
          <p className={styles.hint}>The download includes the answer key. The copied prompt leaves it out.</p>
        </div>
        <LineDiagram />
      </section>

      <details className={styles.panel}>
        <summary>
          <span>01</span> Inspect the prompt
          <small>{sources.length} source records</small>
          <ChevronDown aria-hidden size={20} />
        </summary>
        <div className={styles.contents}>
          <h2>Assignment</h2>
          <p>{assignment}</p>
          <h2>Source records</h2>
          <dl className={styles.sources}>
            {sources.map(({ id, record }) => (
              <div key={id}>
                <dt>{id}</dt>
                <dd>{record}</dd>
              </div>
            ))}
          </dl>
          <h2>Review instructions</h2>
          <ol>{instructions.map((item) => <li key={item}>{item}</li>)}</ol>
          <CopyButton text={prompt} label="Copy prompt" />
        </div>
      </details>

      <details className={styles.panel}>
        <summary>
          <span>02</span>
          <strong className={styles.closed}>Reveal the answer key</strong>
          <strong className={styles.open}>Hide the answer key</strong>
          <small>{checks.length} checks</small>
          <ChevronDown aria-hidden size={20} />
        </summary>
        <Scorecard />
      </details>
      <p className={styles.privacy}>Review the answer in your own assistant. Your score stays in this tab and clears on reload.</p>
      <Link className={styles.guide} href={designReviewGuide.path}>
        Read the AI hardware design review guide <span aria-hidden>→</span>
      </Link>
    </main>
  );
}
