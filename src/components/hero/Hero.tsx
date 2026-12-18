import { hero, site } from "@/content/site";
import { ImageTrail } from "./ImageTrail";
import { Slideshow } from "./Slideshow";
import { ZoomBanner } from "./ZoomBanner";
import styles from "./Hero.module.css";

export function Hero() {
  const [first, second] = hero.wordmark;

  return (
    <section className={`${styles.hero} page-x`} aria-label="Intro" data-intro="home">
      <div className={styles.stage}>
        <ImageTrail images={hero.trail} />

        <h1 className={styles.logoArea}>
          <span className="visually-hidden">
            {site.name} — {hero.wordmark.join(" ")}
          </span>

          {/* Desktop / tablet: one-line wordmark */}
          <span className={styles.logoDesktop} aria-hidden="true">
            <span className={styles.logoScale}>
              <span className={styles.word}>
                {first} {second}
              </span>
            </span>
            <span className={styles.mask}>
              <span className={styles.maskStep2} />
            </span>
          </span>

          {/* Phone: stacked wordmark with a photo slideshow between the lines */}
          <span className={styles.logoMobile} aria-hidden="true">
            <span className={`${styles.mWord} ${styles.mTop}`}>{first}</span>
            <span className={styles.mSlides}>
              <Slideshow images={hero.slides} />
            </span>
            <span className={`${styles.mWord} ${styles.mBottom}`}>{second}</span>
            <span className={styles.mask}>
              <span className={styles.maskStep2} />
            </span>
          </span>
        </h1>

        <p className={styles.tagline}>{hero.tagline}</p>
      </div>

      <ZoomBanner />
    </section>
  );
}
