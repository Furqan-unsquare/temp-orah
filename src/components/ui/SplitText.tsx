import type { CSSProperties, ElementType } from "react";

type Props = {
  text: string;
  /** Tokenise by word or by character (characters stay grouped per word so lines never break mid-word). */
  by: "word" | "char";
  as?: ElementType;
  className?: string;
  /** Seconds before the first token animates. */
  start?: number;
  /** Portion of the element that must be visible before it reveals (0–1). */
  threshold?: number;
};

/**
 * Server-rendered text reveal. Tokens fade/rise in with a CSS stagger once the
 * shared RevealObserver marks the element [data-inview]. Screen readers get the
 * plain sentence; the split spans are hidden from them.
 */
export function SplitText({ text, by, as: Tag = "p", className, start = 0, threshold = 0.5 }: Props) {
  const words = text.split(" ");
  let i = 0;

  return (
    <Tag
      className={className ? `split ${className}` : "split"}
      data-reveal="split"
      data-threshold={threshold}
      style={{ "--start": `${start}s` } as CSSProperties}
    >
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {by === "word" ? (
              <span className="tok" style={{ "--i": i++ } as CSSProperties}>
                {word}
              </span>
            ) : (
              <span className="word">
                {Array.from(word).map((ch, c) => (
                  <span key={c} className="tok" style={{ "--i": i++ } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            )}
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
