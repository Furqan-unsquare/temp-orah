import type { CSSProperties } from "react";

type Props = {
  text: string;
  /** Line height of the roll window, e.g. "12px" or "24px". */
  lineHeight?: string;
  /** Total roll time in seconds and stagger % — matches the Framer component defaults used on the site. */
  duration?: number;
  stagger?: number;
  className?: string;
};

/**
 * Letters slide up one line on hover of the closest `.roll-host` ancestor.
 * The replacement row is a text-shadow, so there is only one copy in the DOM.
 */
export function RollingText({ text, lineHeight = "1.2em", duration = 0.4, stagger = 55, className }: Props) {
  const chars = Array.from(text);
  const step = chars.length ? (duration / chars.length) * (stagger / 100) : 0;

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span
        aria-hidden="true"
        className={className ? `roll ${className}` : "roll"}
        style={{ "--lh": lineHeight, "--step": `${step.toFixed(4)}s` } as CSSProperties}
      >
        {chars.map((ch, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    </>
  );
}
