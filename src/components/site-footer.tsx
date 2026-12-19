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
            <p>AI for hardware development.<br />Product preview.</p>
          </div>
          <nav aria-label="Product">
            <h2>Hardware tools</h2>
            <Link href="/review#test-comparison">Test-run comparison</Link>
            <Link href="/review#change-review">Engineering changes</Link>
            <Link href="/review#issue-disposition">Issue disposition</Link>
            <Link href="/evaluation">Evaluations</Link>
            <Link href="/#access">Availability</Link>
          </nav>
          <nav aria-label="Engineering resources">
            <h2>Resources</h2>
            <Link href="/blog">Engineering guides</Link>
            {posts.map(post => <Link key={post.slug} href={post.path}>{post.shortTitle}</Link>)}
            <Link href="/example">Sensor scorecard</Link>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/about#data-handling">Data handling</Link>
            <Link href="/#faq">FAQ</Link>
            <a href="https://github.com/xpectraflow" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} aria-hidden /></a>
            <a href="mailto:arush@xpectraflow.com?subject=Xpectra%20business%20inquiry">arush@xpectraflow.com <ArrowUpRight size={13} aria-hidden /></a>
            <span>Business inquiries only. No technical files.</span>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 Spandra Labs Private Limited</small>
          <small>India · Building for US civilian commercial teams</small>
        </div>
      </div>
    </footer>
  );
}
