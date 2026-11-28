"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#platform", label: "Platform" },
  { href: "#models", label: "Models" },
  { href: "#orchestration", label: "Orchestration" },
  { href: "#evals", label: "Evals" },
  { href: "#security", label: "Security" },
];

export function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="XpectraFlow home">
      <Image src="/xpectra-mark.svg" width={32} height={32} alt="" />
      <span>Xpectra<span>Flow</span></span>
    </a>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Wordmark />
        <nav aria-label="Main navigation" id="main-nav" className={menuOpen ? "main-nav is-open" : "main-nav"} onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            document.getElementById("menu-toggle")?.focus();
          }
        }}>
          {links.map(({ href, label }) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <div className="mobile-actions">
            <a href="mailto:arush@xpectraflow.com?subject=XpectraFlow%20demo" className="button secondary" onClick={() => setMenuOpen(false)}>Book demo</a>
            <a href="#pilot" className="button primary" onClick={() => setMenuOpen(false)}>Request pilot <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </nav>
        <div className="nav-actions">
          <a href="mailto:arush@xpectraflow.com?subject=XpectraFlow%20demo">Book demo</a>
          <a className="button primary nav-button" href="#pilot">Request pilot <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <button className="menu-toggle" id="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
