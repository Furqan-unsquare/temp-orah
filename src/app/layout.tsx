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

/** Brand display face (from public/fonts/studio) — used for all large headings. */
const serif = localFont({
  variable: "--font-serif",
  display: "swap",
  src: [{ path: "../fonts/SourceSerif4-SemiBold-Display.woff2", weight: "600", style: "normal" }],
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "../fonts/ClashDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" },
  ],
  fallback: ["Arial", "sans-serif"],
});

const switzer = localFont({
  variable: "--font-switzer",
  display: "swap",
  src: [
    { path: "../fonts/Switzer-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Switzer-Semibold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Switzer-Bold.woff2", weight: "700", style: "normal" },
  ],
  fallback: ["Arial", "sans-serif"],
});

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [{ path: "../fonts/Inter-Regular-latin.woff2", weight: "400", style: "normal" }],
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
      className={`${serif.variable} ${clash.variable} ${switzer.variable} ${inter.variable}`}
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
