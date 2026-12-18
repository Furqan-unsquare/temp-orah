import Image from "next/image";
import { footer } from "@/content/site";
import { RollingText } from "@/components/ui/RollingText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bg} data-scrollfx data-smooth="16" aria-hidden="true">
        <div className={styles.bgInner}>
          <Image src={footer.image} alt="" fill sizes="100vw" quality={70} className={styles.bgImg} />
        </div>
      </div>

      <div className={`${styles.bottom} page-x`}>
        <ul className={styles.socials}>
          {footer.socials.map((s) => (
            <li key={s.icon}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label={s.name} title={s.name}>
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className={`${styles.back} roll-host`}>
          <RollingText text={footer.backToTop.toUpperCase()} lineHeight="24px" />
        </a>
      </div>
    </footer>
  );
}
