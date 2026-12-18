"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import styles from "./LiquidGlass.module.css";

type Settings = {
  scale: number;
  radius: number;
  border: number;
  lightness: number;
  displace: number;
  alpha: number;
  blur: number;
  dispersion: number;
  frost: number;
  borderColor: string;
};

/** Values used by the original header. */
const DEFAULTS: Settings = {
  scale: 120,
  radius: 50,
  border: 0.05,
  lightness: 33,
  displace: 2.5,
  alpha: 0.8,
  blur: 4,
  dispersion: 30,
  frost: 0.06,
  borderColor: "rgba(120, 120, 120, 0.7)",
};

/**
 * Refractive "liquid glass" panel: an SVG displacement map (red/blue gradients)
 * drives a chromatic feDisplacementMap used as a backdrop-filter. Only Chromium
 * supports SVG backdrop filters, so other engines get a frosted blur instead.
 */
export function LiquidGlass({ settings = DEFAULTS }: { settings?: Settings }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 400, h: 200 });
  const [svgFilter, setSvgFilter] = useState(false);
  const id = `liquid-glass-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Chromium-based browsers (Chrome, Edge, Opera…) render SVG backdrop filters; WebKit/Gecko don't.
    const nav = navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } };
    const chromium =
      !!nav.userAgentData?.brands?.some((b) => b.brand === "Chromium") || /\b(Chrome|Chromium)\//.test(navigator.userAgent);
    setSvgFilter(chromium);

    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height) setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const map = useMemo(() => {
    const t = { ...settings, blend: "difference", x: "R", y: "B" };
    const r = size.w / 2;
    const i = size.h / 2;
    const a = Math.min(r, i) * (t.border * 0.5);
    const o = Math.min(t.radius, size.w / 2, size.h / 2);
    const svg = `<svg viewBox="0 0 ${r} ${i}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="red" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="blue" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs><rect x="0" y="0" width="${r}" height="${i}" fill="black"/><rect x="0" y="0" width="${r}" height="${i}" rx="${o}" fill="url(#red)"/><rect x="0" y="0" width="${r}" height="${i}" rx="${o}" fill="url(#blue)" style="mix-blend-mode:${t.blend}"/><rect x="${a}" y="${a}" width="${r - a * 2}" height="${i - a * 2}" rx="${o}" fill="hsl(0 0% ${t.lightness}% / ${t.alpha})" style="filter:blur(${t.blur}px)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }, [size, settings]);

  const s = settings;
  const disp = s.scale + s.dispersion;

  return (
    <div ref={box} className={styles.root} style={{ borderRadius: s.radius }}>
      <div
        className={styles.glass}
        data-engine={svgFilter ? "svg" : "fallback"}
        style={{
          borderRadius: s.radius,
          background: `hsl(0 0% 100% / ${s.frost})`,
          ...(svgFilter ? { backdropFilter: `url(#${id})` } : null),
        }}
      >
        {svgFilter && (
          <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <filter id={id} colorInterpolationFilters="sRGB">
                <feImage href={map} x="0" y="0" width="100%" height="100%" result="map" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={disp} xChannelSelector="R" yChannelSelector="B" result="dispRed" />
                <feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="red" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={disp} xChannelSelector="R" yChannelSelector="B" result="dispGreen" />
                <feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="green" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale={disp} xChannelSelector="R" yChannelSelector="B" result="dispBlue" />
                <feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="blue" />
                <feBlend in="red" in2="green" mode="screen" result="rg" />
                <feBlend in="rg" in2="blue" mode="screen" result="output" />
                <feGaussianBlur in="output" stdDeviation={s.displace} />
              </filter>
            </defs>
          </svg>
        )}
      </div>
      <div
        className={styles.border}
        style={{
          borderRadius: s.radius,
          background: `linear-gradient(315deg, ${s.borderColor} 0%, rgba(120,120,120,0) 30%, rgba(120,120,120,0) 70%, ${s.borderColor} 100%) border-box`,
        }}
      />
    </div>
  );
}
