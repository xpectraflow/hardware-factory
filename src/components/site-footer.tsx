import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { posts } from "@/lib/posts";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-columns">
          <div>
            <Wordmark />
            <p>AI tools in development for US commercial hardware teams: test reports, test run comparisons and engineering change reviews.</p>
          </div>
          <nav aria-label="Product">
            <h2>Hardware engineering</h2>
            <Link href="/review#test-comparison">Test run comparison</Link>
            <Link href="/review#change-review">Engineering change review</Link>
            <Link href="/review#issue-disposition">Issue disposition example</Link>
            <Link href="/evaluation">Evaluation method</Link>
            <Link href="/#access">Product availability</Link>
          </nav>
          <nav aria-label="Engineering resources">
            <h2>Engineering resources</h2>
            <Link href="/blog">Engineering blog</Link>
            {posts.map(post => <Link key={post.slug} href={post.path}>{post.shortTitle}</Link>)}
            <Link href="/example">Sensor review scorecard</Link>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link href="/about">About Xpectra</Link>
            <Link href="/about#data-handling">Setup and data handling</Link>
            <Link href="/#faq">Frequently asked questions</Link>
            <a href="https://github.com/xpectraflow" target="_blank" rel="noopener noreferrer">Xpectra on GitHub <ArrowUpRight size={13} aria-hidden /></a>
            <a href="mailto:arush@xpectraflow.com?subject=Xpectra%20business%20inquiry">arush@xpectraflow.com <ArrowUpRight size={13} aria-hidden /></a>
            <span>Business inquiries only. Please don’t send technical files.</span>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 Spandra Labs Private Limited</small>
          <small>Based in India · Serving US civilian commercial teams</small>
        </div>
      </div>
    </footer>
  );
}
