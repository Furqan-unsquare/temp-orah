"use client";

import { getImageProps, type StaticImageData } from "next/image";
import { useEffect, useMemo, useRef } from "react";
import styles from "./ImageTrail.module.css";

const W = 245;
const H = 170;
/** Framer "frequency: 20" → spawn a new image every ~123px of pointer travel. */
const SPACING = 200 - ((20 - 1) * 199) / 49;
const VISIBLE_MS = 500;
const START_AFTER_MS = 2100; // once the hero intro has finished
const MAX_LIVE = 24;

/**
 * Cursor image trail over the hero (desktop, mouse only). Images are created
 * and animated directly with the Web Animations API — no React renders per
 * spawn. Optimised sources come from next/image so they're resized + AVIF/WebP.
 */
export function ImageTrail({ images }: { images: StaticImageData[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const sources = useMemo(
    () =>
      images.map((img) => {
        const { props } = getImageProps({ src: img, alt: "", width: W, height: H, quality: 70 });
        return { src: props.src, srcSet: props.srcSet };
      }),
    [images],
  );

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = getComputedStyle(document.documentElement);
    const easeIn = root.getPropertyValue("--ease-spring-464-100").trim() || "ease-out";
    const readyAt = performance.now() + START_AFTER_MS;
    let last: { x: number; y: number } | null = null;
    let index = 0;
    let live = 0;

    // Warm the cache once the hero is on screen so the first images pop instantly.
    let warmed = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || warmed) return;
        warmed = true;
        io.disconnect();
        const warm = () =>
          sources.forEach((s) => {
            const img = new Image();
            img.decoding = "async";
            if (s.srcSet) img.srcset = s.srcSet;
            img.src = s.src;
          });
        if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 2500 });
        else setTimeout(warm, 1200);
      },
      { threshold: 0.1 },
    );
    io.observe(layer);

    const spawn = (x: number, y: number) => {
      if (live >= MAX_LIVE) return;
      const s = sources[index];
      index = (index + 1) % sources.length;

      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.width = W;
      img.height = H;
      if (s.srcSet) img.srcset = s.srcSet;
      img.src = s.src;
      img.className = styles.item;
      img.style.transform = `translate3d(${x - W / 2}px, ${y - H / 2}px, 0)`;
      layer.appendChild(img);
      live++;

      const enter = img.animate(
        [
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 1347, easing: easeIn, fill: "forwards" },
      );

      window.setTimeout(() => {
        const cs = getComputedStyle(img);
        const from = { opacity: cs.opacity, scale: cs.scale === "none" ? "1" : cs.scale };
        enter.cancel();
        const exit = img.animate([from, { opacity: 0, scale: 0.9 }], {
          duration: 400,
          easing: "cubic-bezier(0.84, 0, 0.24, 1)",
          fill: "forwards",
        });
        exit.onfinish = () => {
          img.remove();
          live--;
        };
      }, VISIBLE_MS);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || performance.now() < readyAt) return;
      const r = layer.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) <= SPACING) return;
      last = { x, y };
      spawn(x, y);
    };
    const onLeave = () => {
      last = null;
    };

    layer.addEventListener("pointermove", onMove, { passive: true });
    layer.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      layer.removeEventListener("pointermove", onMove);
      layer.removeEventListener("pointerleave", onLeave);
      layer.replaceChildren();
    };
  }, [sources]);

  return <div ref={ref} className={styles.layer} aria-hidden="true" />;
}
