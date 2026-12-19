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
            <p>AI workflows for hardware development: design, simulation, test and build. Your engineer signs off.</p>
          </div>
          <nav aria-label="Product">
            <h2>Hardware tools</h2>
            <Link href="/review#sim-review">FEA review</Link>
            <Link href="/review#dvt-coverage">DVT coverage</Link>
            <Link href="/review#eco-impact">ECO impact</Link>
            <Link href="/review#ncr-disposition">NCR disposition</Link>
            <Link href="/evaluation">Evaluations</Link>
            <Link href="/#access">Early access</Link>
          </nav>
          <nav aria-label="Engineering resources">
            <h2>Resources</h2>
            <Link href="/blog">Engineering guides</Link>
            {posts.map(post => <Link key={post.slug} href={post.path}>{post.shortTitle}</Link>)}
            <Link href="/example">Sensor trade study</Link>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/about#team">Team</Link>
            <Link href="/about#data-handling">Data handling</Link>
            <Link href="/#faq">FAQ</Link>
            <a href="mailto:arush@xpectraflow.com?subject=Xpectra">arush@xpectraflow.com <ArrowUpRight size={13} aria-hidden /></a>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 Spandra Labs Private Limited · Xpectra</small>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <small>India · Building for US civilian commercial teams</small>
        </div>
      </div>
    </footer>
  );
}
