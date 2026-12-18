"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Slideshow.module.css";

/**
 * Hard-cut slideshow (one frame every 0.5s) between the stacked phone logo lines.
 * Only ticks on phone widths, while visible, and never with reduced motion.
 */
export function Slideshow({ images, interval = 500 }: { images: StaticImageData[]; interval?: number }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phone = matchMedia("(max-width: 809px)");
    let visible = false;
    let timer = 0;

    const sync = () => {
      window.clearInterval(timer);
      timer = 0;
      if (visible && phone.matches) {
        timer = window.setInterval(() => setActive((i) => (i + 1) % images.length), interval);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    phone.addEventListener("change", sync);

    return () => {
      io.disconnect();
      phone.removeEventListener("change", sync);
      window.clearInterval(timer);
    };
  }, [images.length, interval]);

  return (
    <span ref={ref} className={styles.root}>
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt=""
          fill
          sizes="(max-width: 809px) 290px, 1px"
          loading={i === 0 ? "eager" : "lazy"}
          className={styles.img}
          data-active={i === active || undefined}
        />
      ))}
    </span>
  );
}
