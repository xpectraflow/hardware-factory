import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Rss } from "lucide-react";
import { posts, displayDate, type Article } from "@/lib/posts";
import styles from "./guides.module.css";

export function Cover({ post, eager = true }: { post: Article; eager?: boolean }) {
  return <Image src={post.cover} loading={eager ? "eager" : "lazy"} alt={post.caption} width={800} height={390} className={styles.cover} />;
}

export function Guides({ index = false }: { index?: boolean }) {
  const Heading = index ? "h1" : "h2";
  const Title = index ? "h2" : "h3";
  return (
    <section className={`section ${styles.guides}`} aria-labelledby="guides-title">
      <div className="shell">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">{index ? "Xpectra engineering blog" : "From the blog"}</p>
            <Heading id="guides-title" className="section-title">
              {index ? "Hardware engineering guides" : "Engineering guides"}
            </Heading>
          </div>
          {index
            ? <a href="/feed.xml"><Rss size={15} aria-hidden /> RSS feed</a>
            : <Link href="/blog">Engineering blog <ArrowRight size={16} aria-hidden /></Link>}
        </div>
        {index && <p className={`section-copy ${styles.intro}`}>Work through a design review or tolerance calculation. Inspect the applicable revision, reproduce the math and identify the evidence still needed.</p>}
        <div className={styles.cards}>
          {posts.map(post => (
            <article key={post.slug} className={styles.card}>
              <div className={styles.art}><Cover post={post} eager={index} /></div>
              <div className={styles.meta}>
                <span>{post.category}</span>
                <time dateTime={post.date}>{displayDate(post.date)}</time>
              </div>
              <Title>
                <Link href={post.path}>{index ? post.title : post.shortTitle}<ArrowUpRight size={23} aria-hidden /></Link>
              </Title>
              {index && <p>{post.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
