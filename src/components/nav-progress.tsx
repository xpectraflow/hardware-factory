"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Pending = { from: string; visible: boolean };

/**
 * A thin top bar for route changes that are not instant, such as an unprefetched link on a slow network.
 * It appears only after 120 ms, so prefetched navigations stay free of visual noise.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [pending, setPending] = useState<Pending | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const clear = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      clear();
      setPending({ from: window.location.pathname, visible: false });
      timers.current.push(
        window.setTimeout(() => setPending(current => current && { ...current, visible: true }), 120),
        window.setTimeout(() => setPending(null), 10000),
      );
    }
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); clear(); };
  }, []);

  const arrived = pending !== null && pathname !== pending.from;

  useEffect(() => {
    if (!arrived) return;
    timers.current.forEach(window.clearTimeout);
    const reset = window.setTimeout(() => setPending(null), 450);
    timers.current = [reset];
    return () => window.clearTimeout(reset);
  }, [arrived]);

  const state = !pending?.visible ? "idle" : arrived ? "done" : "loading";
  return <div className="nav-progress" data-state={state} aria-hidden="true" />;
}
