import { TransitionLink as Link } from "@/components/transition/PageTransition";
import { RollingText } from "./RollingText";
import styles from "./PillButton.module.css";

type Props = {
  label: string;
  /** Internal paths use next/link; omit href to render a <button>. */
  href?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
};

/** Outlined pill: a purple blob rises from below on hover while the label rolls. */
export function PillButton({ href, label, external, type = "button", disabled }: Props) {
  const inner = (
    <>
      <span className={styles.filler} aria-hidden="true" />
      <span className={styles.label}>
        <RollingText text={label.toUpperCase()} lineHeight="12px" />
      </span>
    </>
  );
  const className = `${styles.pill} roll-host`;

  if (!href) {
    return (
      <button type={type} className={className} disabled={disabled}>
        {inner}
      </button>
    );
  }
  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
