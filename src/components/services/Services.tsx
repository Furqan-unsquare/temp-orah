"use client";

import Image from "next/image";
import { TransitionLink as Link } from "@/components/transition/PageTransition";
import { useState, type CSSProperties } from "react";
import { projects, services } from "@/content/site";
import styles from "./Services.module.css";

const STAGE_W = 1296;
const STAGE_H = 869;
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(4)}%`;

/**
 * Hovering (or focusing) a discipline highlights it and glides the four
 * floating images into that discipline's layout. The last one stays active.
 * Each word links to its section on the Work page (or the Work page itself
 * when that discipline has no projects yet).
 */
export function Services() {
  const [active, setActive] = useState(services.defaultIndex);
  const items = services.items;

  return (
    <section className={`${styles.section} page-x`} aria-label="Services">
      <div className={styles.stage}>
        <ul className={styles.words}>
          {items.map((item, i) => {
            const hasWork = projects.some((p) => p.category === item.id);
            return (
              <li key={item.id}>
                <Link
                  href={hasWork ? `/work#${item.id}` : "/work"}
                  className={styles.word}
                  data-active={i === active || undefined}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.shots} aria-hidden="true">
          {[0, 1, 2, 3].map((slot) => {
            const box = items[active].shots[slot];
            const style = {
              left: pct(box.x, STAGE_W),
              top: pct(box.y, STAGE_H),
              width: pct(box.w, STAGE_W),
              height: pct(box.h, STAGE_H),
            } as CSSProperties;
            return (
              <div key={slot} className={styles.shot} style={style}>
                {items.map((item, i) => (
                  <Image
                    key={item.id}
                    src={item.shots[slot].src}
                    alt=""
                    fill
                    sizes="(max-width: 809px) 1px, (max-width: 1440px) 22vw, 320px"
                    className={styles.img}
                    data-active={i === active || undefined}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
