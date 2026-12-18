"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./ViewCursor.module.css";

/**
 * White "VIEW" pill that trails the pointer over [data-cursor="view"] areas.
 * A link can set its own pill text with data-cursor-label.
 * mix-blend-mode: difference makes it invert whatever is under it.
 * Only mounts its listeners on devices with a precise, hover-capable pointer.
 * Hides on click and on every route change so it never lingers across pages.
 */
export function ViewCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const hideRef = useRef<() => void>(() => {});
  const pathname = usePathname();

  useEffect(() => {
    hideRef.current();
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    const pill = pillRef.current;
    if (!el || !pill || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let x = -100, y = -100, cx = -100, cy = -100;
    let visible = false;
    let raf = 0;
    let last = 0;

    hideRef.current = () => {
      visible = false;
      el.dataset.state = "off";
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const a = 1 - Math.exp(-22 * dt);
      cx += (x - cx) * a;
      cy += (y - cy) * a;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const link = (e.target as Element | null)?.closest?.<HTMLElement>('[data-cursor="view"] a');
      const over = link != null;
      if (link) {
        const label = link.dataset.cursorLabel ?? "View";
        if (pill.dataset.label !== label) pill.dataset.label = label;
      }
      if (over !== visible) {
        visible = over;
        if (over && el.dataset.state !== "on") {
          // Jump to the pointer when appearing so it doesn't fly in from far away.
          cx = x;
          cy = y;
          el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        }
        el.dataset.state = over ? "on" : "off";
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => hideRef.current();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onLeave, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      hideRef.current = () => {};
    };
  }, []);

  return (
    <div ref={ref} className={styles.cursor} data-state="off" aria-hidden="true">
      <span ref={pillRef} className={styles.pill} data-label="View" />
    </div>
  );
}
