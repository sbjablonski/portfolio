"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { pageWarpSupported } from "@/lib/home/pageWarp";
import { sampleDistortProfile as sampleProfile } from "@/lib/motion/distortProfile";
import styles from "./PageWarp.module.css";

/** Viewport fraction where the warp begins; everything above stays flat. */
const BAND_TOP = 0.75;
const BAND = 1 - BAND_TOP;
/** Edge rise of the arc at full bend, as a fraction of viewport height. */
const EDGE_RISE = 0.3 * BAND;
/** Downward lag of content at the bottom edge, as a fraction of viewport height. */
const DROP = 0.08 * BAND;

/** Blur (px) applied after displacement to anti-alias its pixel steps. */
const SMOOTHING = 0.7;
/** Device-pixel density cap for the generated map. */
const MAX_DPR = 2;
/** Bottom-edge dim toward the page background. Set false to keep content fully opaque. */
const FADE = true;

/**
 * Per-row terms of the displacement field. A pixel in row `j` at normalized x
 * `u` (−1…1) samples the page at y + dy, where
 *   dy = offset[j] − bend[j] · u² · edge
 * and `offset` is the accumulated stretch (1/s − 1 per row) minus the drop.
 */
function buildRows(rows: number, vh: number) {
  const rowPx = vh / rows;
  const drop = DROP * vh;
  const offset = new Float32Array(rows);
  const bend = new Float32Array(rows);
  let stretchOffset = 0;

  for (let j = 0; j < rows; j += 1) {
    const y = (j + 0.5) / rows;
    if (y < BAND_TOP) continue;
    const p = 1 - (y - BAND_TOP) / (1 - BAND_TOP);
    const s = sampleProfile(p);
    stretchOffset += (1 / s.stretch - 1) * rowPx;
    offset[j] = stretchOffset - s.drop * drop;
    bend[j] = s.bend;
  }
  return { offset, bend, edge: EDGE_RISE * vh };
}

/**
 * One viewport-space distortion over the whole home page: a fixed displacement
 * map (no per-frame filter work) warps whatever scrolls through the lower half.
 * Chromium-only — backdrop-filter does not accept SVG filters elsewhere — so
 * other browsers keep the per-element CSS version (`html[data-page-warp]` is
 * the switch that turns that off; a boot script in the root layout sets it
 * before first paint on a hard load).
 *
 * The layers stay transparent until the first map has decoded, then fade in,
 * so the warp never shows half-built.
 */
export function PageWarp() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const imageRef = useRef<SVGFEImageElement>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);

  // Layout effect: on client navigation the switch lands before the first paint.
  useLayoutEffect(() => {
    if (!pageWarpSupported()) return;
    const html = document.documentElement;
    html.dataset.pageWarp = "";
    setEnabled(true);
    return () => {
      delete html.dataset.pageWarp;
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    let objectUrl: string | undefined;
    let buildId = 0;

    const build = () => {
      const image = imageRef.current;
      const displace = displaceRef.current;
      const filter = filterRef.current;
      if (!ctx || !image || !displace || !filter) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const cols = Math.round(vw * dpr);
      const rows = Math.round(vh * dpr);
      canvas.width = cols;
      canvas.height = rows;

      const { offset, bend, edge } = buildRows(rows, vh);

      // Largest shift sits at u = 0 or u = ±1 of some row.
      let max = 1;
      for (let j = 0; j < rows; j += 1) {
        max = Math.max(max, Math.abs(offset[j]), Math.abs(offset[j] - bend[j] * edge));
      }
      // dy = scale × (G − 0.5): fit the largest shift in the 8-bit range.
      const scale = 2 * max * 1.04;

      const u2 = new Float32Array(cols);
      for (let i = 0; i < cols; i += 1) {
        const u = ((i + 0.5) / cols) * 2 - 1;
        u2[i] = u * u;
      }

      const data = ctx.createImageData(cols, rows);
      const px = data.data;

      // Rows above the band carry no shift: fill them with the neutral pixel in one pass.
      let bandStart = 0;
      while (bandStart < rows && (bandStart + 0.5) / rows < BAND_TOP) bandStart += 1;
      const neutral = new Uint32Array(new Uint8ClampedArray([128, 128, 128, 255]).buffer)[0];
      new Uint32Array(px.buffer).fill(neutral, 0, bandStart * cols);

      for (let j = bandStart; j < rows; j += 1) {
        const base = offset[j];
        const arc = bend[j] * edge;
        for (let i = 0; i < cols; i += 1) {
          const g = 255 * (0.5 + (base - arc * u2[i]) / scale);
          const k = (j * cols + i) * 4;
          px[k] = 128;
          px[k + 1] = g < 0 ? 0 : g > 255 ? 255 : Math.round(g);
          px[k + 2] = 128;
          px[k + 3] = 255;
        }
      }
      ctx.putImageData(data, 0, 0);

      filter.setAttribute("width", String(vw));
      filter.setAttribute("height", String(vh));
      image.setAttribute("width", String(vw));
      image.setAttribute("height", String(vh));
      displace.setAttribute("scale", String(scale));

      const id = (buildId += 1);
      canvas.toBlob((blob) => {
        if (!blob || id !== buildId) return;
        const next = URL.createObjectURL(blob);
        // Decode before handing it to the filter, so the first frame it paints is the full map.
        const probe = new Image();
        probe.src = next;
        void probe
          .decode()
          .catch(() => {})
          .then(() => {
            if (id !== buildId) {
              URL.revokeObjectURL(next);
              return;
            }
            image.setAttribute("href", next);
            if (objectUrl) URL.revokeObjectURL(objectUrl);
            objectUrl = next;
            requestAnimationFrame(() => {
              if (id === buildId) setReady(true);
            });
          });
      }, "image/png");
    };

    let frame = requestAnimationFrame(build);
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(build);
    };
    window.addEventListener("resize", onResize);

    return () => {
      buildId += 1;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [enabled]);

  if (!enabled) return null;

  // Portaled to <body>: the page-transition wrapper has will-change: transform,
  // which would otherwise become the containing block of these fixed layers.
  return createPortal(
    <>
      <svg className={styles.defs} aria-hidden focusable="false">
        <defs>
          <filter
            ref={filterRef}
            id="page-warp"
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1"
            height="1"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={imageRef}
              x="0"
              y="0"
              width="1"
              height="1"
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              ref={displaceRef}
              in="SourceGraphic"
              in2="map"
              scale="1"
              xChannelSelector="B"
              yChannelSelector="G"
              result="displaced"
            />
            {/* Displacement samples nearest-pixel, so edges stair-step; a hair of blur smooths them. */}
            <feGaussianBlur in="displaced" stdDeviation={SMOOTHING} />
          </filter>
        </defs>
      </svg>
      <div className={`${styles.warp}${ready ? ` ${styles.ready}` : ""}`} aria-hidden />
      <div className={`${styles.soften}${ready ? ` ${styles.ready}` : ""}`} aria-hidden />
      {FADE ? (
        <div className={`${styles.fade}${ready ? ` ${styles.ready}` : ""}`} aria-hidden />
      ) : null}
    </>,
    document.body,
  );
}
