"use client";

import { useEffect } from "react";

/**
 * Feeds the pointer position to the glass styles:
 *  --gx / --gy on the page wrapper position the page-wide glow (.lg-glow);
 *  --mx / --my on each hovered .lg / .lg-btn position its highlight.
 * Renders nothing. Skipped entirely when the visitor prefers reduced motion.
 */
export default function GlassPointer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const page = document.querySelector<HTMLElement>(".lg-page");
    if (!page) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const r = page.getBoundingClientRect();
      page.style.setProperty("--gx", `${e.clientX - r.left}px`);
      page.style.setProperty("--gy", `${e.clientY - r.top}px`);
      let el = e.target instanceof Element ? e.target.closest<HTMLElement>(".lg, .lg-btn") : null;
      while (el) {
        const b = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(((e.clientX - b.left) / b.width) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(((e.clientY - b.top) / b.height) * 100).toFixed(1)}%`);
        el = el.parentElement ? el.parentElement.closest<HTMLElement>(".lg, .lg-btn") : null;
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
