import Image from "next/image";
import { about } from "@/content/site";
import { SplitText } from "@/components/ui/SplitText";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`${styles.section} page-x`} aria-labelledby="about-title">
      <h2 id="about-title" className="visually-hidden">
        About
      </h2>
      <div className={styles.card}>
        <div className={styles.bg} data-scrollfx data-smooth="12" aria-hidden="true">
          <div className={styles.bgInner}>
            <Image
              src={about.image}
              alt=""
              fill
              sizes="(max-width: 1920px) 100vw, 1776px"
              quality={70}
              className={styles.bgImg}
            />
          </div>
        </div>

        <div className={styles.top}>
          <SplitText as="p" by="word" text={about.city.toUpperCase()} className={styles.city} />
          <ul className={styles.tags}>
            {about.tags.map((t) => (
              <li key={t} className={styles.tag}>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <SplitText as="p" by="char" text={about.roleTop.toUpperCase()} className={styles.roleTop} />
          <div className={styles.row}>
            <SplitText
              as="p"
              by="char"
              text={about.roleBottom.toUpperCase()}
              start={0.2}
              threshold={1}
              className={styles.roleBottom}
            />
            <SplitText as="p" by="word" text={about.bio} start={0.4} className={styles.bio} />
          </div>
        </div>
      </div>
    </section>
  );
}
