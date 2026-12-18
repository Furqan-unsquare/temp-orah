"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Always shows the visitor's current year. The static HTML carries the build
 * year; the browser corrects it on hydration if a new year has started since.
 */
export function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
  return <>{year}</>;
}
