import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="shell section">
      <p className="eyebrow">404</p>
      <h1 className="section-title">Page not found</h1>
      <p className="section-copy" style={{ marginBlock: "22px 32px" }}>Browse the engineering guides or return to the hardware workflows.</p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link className="btn btn-primary" href="/blog">Engineering blog</Link>
        <Link className="btn btn-secondary" href="/#workflows">Explore workflows</Link>
      </div>
    </main>
  );
}
