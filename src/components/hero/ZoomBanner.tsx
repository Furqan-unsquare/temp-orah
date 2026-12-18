"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/content/site";
import styles from "./ZoomBanner.module.css";

/**
 * Show-reel banner (originally a 45 MB GIF, now a ~2 MB WebM/MP4 with a
 * 0.4 MB phone version). The video only downloads/plays near the viewport and
 * pauses off-screen. Scale goes 1.25 → 1 with scroll via ScrollFX (--p).
 */
export function ZoomBanner() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    const w = wrap.current;
    if (!v || !w) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.muted = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          if (!reduced) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(w);
    return () => io.disconnect();
  }, []);

  const { desktop, mobile, poster, label } = hero.video;

  return (
    <div ref={wrap} className={styles.wrap} data-scrollfx data-smooth="16">
      <div className={styles.clip}>
        <video ref={video} className={styles.video} muted loop playsInline preload="none" poster={poster} aria-label={label}>
          <source media="(max-width: 809px)" src={mobile.webm} type="video/webm" />
          <source media="(max-width: 809px)" src={mobile.mp4} type="video/mp4" />
          <source src={desktop.webm} type="video/webm" />
          <source src={desktop.mp4} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
