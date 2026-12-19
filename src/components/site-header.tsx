"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./wordmark";

const links = [
  ["Workflows", "/#workflows"],
  ["How it works", "/#how-it-works"],
  ["Evaluation", "/evaluation"],
  ["Company", "/about"],
  ["Guides", "/blog"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const path = usePathname();
  const isReview = path === "/review";

  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
    }}>
      <div className="shell nav-shell">
        <Wordmark />
        <nav aria-label="Main navigation" id="main-nav" className={open ? "main-nav is-open" : "main-nav"}>
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <a href="https://github.com/xpectraflow" className="github" aria-label="Xpectra on GitHub" target="_blank" rel="noopener noreferrer">
            <Github size={19} aria-hidden="true" />
          </a>
          <Link href={isReview ? "/#access" : "/review"} className="btn btn-primary nav-button">
            {isReview ? "Product updates" : "View examples"} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button className="menu-toggle" ref={toggle} type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
