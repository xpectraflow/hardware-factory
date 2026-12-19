import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { StructuredData, breadcrumbs } from "@/components/structured-data";
import { CopyButton } from "@/components/copy-button";
import { Cover } from "@/components/guides";
import { posts, displayDate, type Article } from "@/lib/posts";
import { absolute, blog, founder, founderPerson, organization } from "@/lib/site";
import styles from "./article.module.css";

export function BlogPost({ post }: { post: Article }) {
  const other = posts.find(item => item.slug !== post.slug);
  const url = absolute(post.path);
  const publisher = { "@id": organization["@id"] };
  return (
    <main id="main-content" className={`shell ${styles.page}`}>
      <StructuredData nodes={[
        {
          "@type": "BlogPosting",
          "@id": url + "#article",
          url, mainEntityOfPage: url,
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          inLanguage: "en-US",
          author: founderPerson, publisher,
          articleSection: post.category,
          isPartOf: { "@type": "Blog", url: absolute(blog.path), name: "Xpectra engineering blog" },
          isAccessibleForFree: true,
          image: [absolute("/cards/" + post.slug), absolute(post.cover)],
          citation: post.sources.map(source => absolute(source.url)),
        },
        breadcrumbs([{ path: "/", title: "Xpectra" }, { path: blog.path, title: "Blog" }, post]),
      ]} />
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <Link href="/">Xpectra</Link><ChevronRight size={13} aria-hidden />
        <Link href="/blog">Blog</Link><ChevronRight size={13} aria-hidden />
        <span aria-current="page">{post.shortTitle}</span>
      </nav>
      <article>
        <div className={styles.hero}>
          <div>
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className={styles.byline}>By <Link href="/about#team">{founder.name}</Link>, {founder.jobTitle} · <time dateTime={post.date}>{displayDate(post.date)}</time></p>
          </div>
          <figure>
            <Cover post={post} />
            <figcaption>{post.caption}</figcaption>
          </figure>
        </div>
        <div className={styles.body}>
          <p className={styles.lead}>{post.answer}</p>
          <nav className={styles.contents} aria-label="On this page">
            <strong>On this page</strong>
            {post.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}
            <a href="#references">Sources</a>
          </nav>
          <div className={styles.text}>
            {post.sections.map(({ id, heading, paragraphs, table, steps, prompt }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{heading}</h2>
                {paragraphs.map(text => <p key={text}>{text}</p>)}
                {table && (
                  <div className={styles.table} role="region" aria-label={`${heading} Data table`} tabIndex={0}>
                    <table aria-labelledby={`${id}-title`}>
                      <thead><tr>{table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                      <tbody>
                        {table.rows.map(([label, ...cells]) => (
                          <tr key={label}>
                            <th scope="row">{label}</th>
                            {cells.map((cell, i) => <td key={table.headers[i + 1]}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {steps && <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>}
                {prompt && (
                  <div className={styles.prompt}>
                    <CopyButton text={prompt} label="Copy prompt" className="btn btn-secondary" />
                    <pre>{prompt}</pre>
                  </div>
                )}
              </section>
            ))}
            <section id="references" className={styles.sources}>
              <h2>Sources</h2>
              {post.sources.map(({ label, url }) => url.startsWith("/") && !url.endsWith(".md")
                ? <Link key={url} href={url}>{label}<ArrowRight size={15} aria-hidden /></Link>
                : <a key={url} href={url} download={url.endsWith(".md")}>{label}<ArrowUpRight size={15} aria-hidden /></a>
              )}
            </section>
            <aside className={styles.next}>
              <h2>See the engineering handoff</h2>
              <p>Inspect a change review with its source records, open questions and a downloadable decision record.</p>
              <Link className="btn btn-primary" href="/review">Inspect the review example <ArrowRight size={16} aria-hidden /></Link>
              <Link className={styles.related} href="/example">Try the free scorecard <ArrowRight size={16} aria-hidden /></Link>
            </aside>
            {other && <Link className={styles.related} href={other.path}>Read next · {other.title}<ArrowRight size={17} aria-hidden /></Link>}
          </div>
        </div>
      </article>
    </main>
  );
}
