export type SocialIconName = "instagram" | "behance" | "linkedin";

/** Inline brand glyphs (24×24, currentColor) — no icon library needed. */
export function SocialIcon({ name, size = 24 }: { name: SocialIconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

  switch (name) {
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "behance":
      return (
        <svg {...common} fill="currentColor">
          <path
            fillRule="evenodd"
            d="M2 6.5h5.3c2.1 0 3.4 1.1 3.4 2.8 0 1.1-.6 1.9-1.5 2.3 1.2.3 2 1.3 2 2.7 0 2-1.5 3.2-3.8 3.2H2zm2.5 2v2.9h2.4c1 0 1.5-.5 1.5-1.45S7.9 8.5 6.9 8.5zm0 4.8v3.2h2.6c1.1 0 1.7-.6 1.7-1.6s-.6-1.6-1.7-1.6z"
          />
          <path d="M18 10c-2.6 0-4.3 1.9-4.3 4.3s1.6 4.3 4.4 4.3c1.9 0 3.3-.9 3.9-2.6h-2.2c-.3.5-.9.8-1.7.8-1.2 0-1.9-.7-2-1.9h6c.3-3-1.4-4.9-4.1-4.9zm-1.9 3.4c.1-1 .8-1.7 1.9-1.7s1.7.6 1.8 1.7z" />
          <path d="M15.4 7h5v1.4h-5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} fill="currentColor">
          <path
            fillRule="evenodd"
            d="M5 2.5h14A2.5 2.5 0 0 1 21.5 5v14a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19V5A2.5 2.5 0 0 1 5 2.5zm1.6 7.4V18h2.6V9.9zM7.9 5.6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 9.9V18h2.6v-4.3c0-1.1.4-1.9 1.5-1.9s1.3.9 1.3 1.9V18H19v-4.9c0-2.4-1-3.4-2.9-3.4-1.2 0-2 .5-2.5 1.3V9.9z"
          />
        </svg>
      );
  }
}
