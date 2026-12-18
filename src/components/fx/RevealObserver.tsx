"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One IntersectionObserver per threshold for every [data-reveal] element on the
 * page. When an element enters view it gets [data-inview] and CSS does the rest.
 * Reveals run once, like the original site. Re-scans on every route change.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])"));
    const reveal = (el: Element) => el.setAttribute("data-inview", "");

    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(reveal);
      return;
    }

    const observers = new Map<number, IntersectionObserver>();
    const observerFor = (threshold: number) => {
      let io = observers.get(threshold);
      if (!io) {
        io = new IntersectionObserver(
          (entries, obs) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                reveal(entry.target);
                obs.unobserve(entry.target);
              }
            }
          },
          { threshold },
        );
        observers.set(threshold, io);
      }
      return io;
    };

    const vh = window.innerHeight;
    for (const el of els) {
      let t = parseFloat(el.dataset.threshold ?? "0") || 0;
      // An element taller than the viewport can never be 100% visible: cap it.
      const h = el.offsetHeight;
      if (h > 0) t = Math.min(t, (vh * 0.9) / h);
      observerFor(Math.round(t * 100) / 100).observe(el);
    }

    return () => observers.forEach((io) => io.disconnect());
  }, [pathname]);

  return null;
}
