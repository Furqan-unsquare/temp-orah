import Image from "next/image";
import { TransitionLink as Link } from "@/components/transition/PageTransition";
import { nav, site } from "@/content/site";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LiquidGlass } from "./LiquidGlass";
import styles from "./Header.module.css";

/**
 * Fixed glass pill shared by every page. On the home page its contents drop in
 * once the hero intro finishes (2.1s desktop / 1.4s phone); elsewhere almost
 * immediately. Timed with CSS, so it works before hydration.
 */
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.glass} aria-hidden="true">
        <LiquidGlass />
      </div>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${site.name} — home`}>
          <Image src={site.logo} alt={site.logoAlt} sizes="120px" className={styles.logo} loading="eager" />
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className={styles.year}>
          <sup>®</sup>
          <CurrentYear fallback={new Date().getFullYear()} />
        </p>
      </div>
    </header>
  );
}
