"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Item = { el: HTMLElement; target: number; current: number; k: number };

/**
 * Scroll-linked progress for every [data-scrollfx] element, written to `--p`
 * (0 → 1) and smoothed like Framer's spring-damped scroll transforms.
 *
 * Progress is 0 when the element's top meets the bottom of the viewport and 1
 * when its bottom does — the same mapping as the original "layer in view"
 * transforms. CSS turns `--p` into scale / translate.
 */
export function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const items: Item[] = Array.from(document.querySelectorAll<HTMLElement>("[data-scrollfx]")).map((el) => ({
      el,
      target: 0,
      current: 0,
      k: parseFloat(el.dataset.smooth ?? "14") || 14,
    }));
    if (!items.length) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;

    const measure = () => {
      const vh = window.innerHeight;
      for (const it of items) {
        const r = it.el.getBoundingClientRect();
        const p = (vh - r.top) / Math.max(1, r.height);
        it.target = p < 0 ? 0 : p > 1 ? 1 : p;
      }
    };

    const write = (it: Item) => it.el.style.setProperty("--p", it.current.toFixed(4));

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      let moving = false;
      for (const it of items) {
        const diff = it.target - it.current;
        if (Math.abs(diff) > 0.0005) {
          it.current += diff * (1 - Math.exp(-it.k * dt));
          moving = true;
        } else {
          it.current = it.target;
        }
        write(it);
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      measure();
      if (reduced) {
        items.forEach((it) => {
          it.current = it.target;
          write(it);
        });
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    // Start settled at the current scroll position (no jump on load).
    measure();
    items.forEach((it) => {
      it.current = it.target;
      write(it);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
