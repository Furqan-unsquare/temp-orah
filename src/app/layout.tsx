import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { Header } from "@/components/header/Header";
import { Footer } from "@/components/footer/Footer";
import { RevealObserver } from "@/components/fx/RevealObserver";
import { ScrollFX } from "@/components/fx/ScrollFX";
import { ViewCursor } from "@/components/fx/ViewCursor";
import { PageTransitionSync } from "@/components/transition/PageTransition";
import "./globals.css";

/*
 * Brand fonts (from the studio kit in public/fonts/studio):
 *   Barinda → headings · Mallia → the "As intended" wordmark · Proxima Nova → body and subtext.
 * Barinda and Mallia ship one weight each; the "100 900" range maps every
 * requested weight to that file so browsers never fake a bold.
 */
const heading = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [{ path: "../fonts/Barinda.woff2", weight: "100 900", style: "normal" }],
  fallback: ["Arial Black", "Arial", "sans-serif"],
});

const script = localFont({
  variable: "--font-script",
  display: "swap",
  src: [{ path: "../fonts/Mallia.woff2", weight: "100 900", style: "normal" }],
  fallback: ["Brush Script MT", "cursive"],
});

/** Proxima Nova is a paid font with no web files in this project yet. Figtree (free, from the
 *  studio kit) stands in. To switch, add licensed Proxima Nova .woff2 files to src/fonts and
 *  point `src` at them. */
const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: [{ path: "../fonts/Figtree-Variable.woff2", weight: "300 900", style: "normal" }],
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain so social-share images resolve correctly.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${script.variable} ${body.variable}`}
      // Lets Next turn off CSS smooth-scrolling during route changes (instant jump to top)
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Flag JS before first paint so reveal states never flash for no-JS visitors */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <span id="top" aria-hidden="true" />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />

        {/* Page-wide effect drivers: one listener each, re-armed on every route change */}
        <RevealObserver />
        <ScrollFX />
        <ViewCursor />
        <PageTransitionSync />
      </body>
    </html>
  );
}
