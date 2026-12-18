"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps } from "react";

/**
 * Page transitions, matching the original site's Framer "wipe" effect:
 * the new page is revealed over the old one by a 45° gradient mask with a
 * 30%-wide feathered edge, over 0.8s (styles in globals.css).
 *
 * Built on the browser View Transitions API. Where it isn't supported, or the
 * visitor prefers reduced motion, links simply navigate as normal.
 */

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => Promise<void>) => { ready: Promise<void>; finished: Promise<void> };
};

/** Resolves the pending transition's update callback once the new route has rendered. */
let finishNavigation: (() => void) | null = null;

function settle() {
  finishNavigation?.();
  finishNavigation = null;
}

export function startPageTransition(navigate: () => void) {
  const doc = document as ViewTransitionDoc;
  if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    navigate();
    return;
  }

  settle();
  const root = document.documentElement;
  root.dataset.pageTransition = "wipe";

  const transition = doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        finishNavigation = resolve;
        navigate();
        // Never leave the page frozen if the route is slow to arrive.
        window.setTimeout(settle, 2500);
      }),
  );
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    delete root.dataset.pageTransition;
  });
}

type Props = Omit<ComponentProps<typeof Link>, "onNavigate">;

/** Drop-in replacement for next/link that plays the page transition on navigation. */
export function TransitionLink({ href, ...rest }: Props) {
  const router = useRouter();

  return (
    <Link
      href={href}
      {...rest}
      onNavigate={(e) => {
        if (typeof href !== "string") return;
        const url = new URL(href, window.location.href);
        // Same page (e.g. a hash link): let Next scroll normally.
        if (url.pathname === window.location.pathname) return;
        e.preventDefault();
        startPageTransition(() => router.push(url.pathname + url.search + url.hash));
      }}
    />
  );
}

/** Wait (briefly) for images that will be on screen, so the wipe reveals a finished page. */
async function waitForVisibleImages(maxWait = 900) {
  const vh = window.innerHeight;
  const pending = Array.from(document.querySelectorAll<HTMLImageElement>("main img")).filter((img) => {
    if (img.complete) return false;
    const r = img.getBoundingClientRect();
    return r.bottom > 0 && r.top < vh && r.width > 0;
  });
  if (!pending.length) return;
  await Promise.race([
    Promise.all(pending.map((img) => img.decode().catch(() => {}))),
    new Promise((resolve) => window.setTimeout(resolve, maxWait)),
  ]);
}

/** Mounted once in the root layout: completes the transition when the new route has rendered. */
export function PageTransitionSync() {
  const pathname = usePathname();
  useEffect(() => {
    if (!finishNavigation) return;
    let cancelled = false;
    // Capture the new page from its top (hash links are scrolled by Next itself).
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    waitForVisibleImages().then(() => {
      if (!cancelled) settle();
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);
  return null;
}
