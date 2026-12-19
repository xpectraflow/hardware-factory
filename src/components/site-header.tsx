"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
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
    <>
    <header className="site-header" ref={header} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
    }}>
      <div className="shell nav-shell">
        <Wordmark preload />
        <nav aria-label="Main navigation" id="main-nav" className={open ? "main-nav is-open" : "main-nav"}>
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link href="/#access" className="btn btn-primary nav-button">
            Early access <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <button className="menu-toggle" ref={toggle} type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
    {open && <div className="nav-backdrop" aria-hidden="true" />}
    </>
  );
}
