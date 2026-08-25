import type { CSSProperties } from "react";

/** Figma Bealls case-study artboard (all frames). */
export const BEALLS_V2_ARTBOARD = {
  width: 1440,
  height: 784,
} as const;

/** Figma hero band (777:7203) — frame 1 only. */
export const BEALLS_V2_HERO = {
  width: 1440,
  height: 700,
} as const;

/** Canonical slot rects from Figma — single source for frame placement. */
export const BEALLS_V2_SLOTS = {
  contentInsetX: 60,
  contentWidth: 1320,
  /** Viewport cols 6–7 on the 1440 artboard (600 → 840). */
  copyOffsetX: (5 / 12) * BEALLS_V2_ARTBOARD.width,
  copyWidth: (2 / 12) * BEALLS_V2_ARTBOARD.width,
  copyIntroTop: 296,
  copyIntroSecondaryTop: 392,
  copyPanelCaptionTop: 600,
  brandArchPanelTop: 0,
  brandArchPanelHeight: 784,
  brandArchLogosTop: 357,
  brandArchLogosWidth: 874,
  brandArchLogosHeight: 70,
  carouselTop: 160,
  carouselViewportHeight: 400,
  carouselSlideWidth: 654,
  kopGridWidth: 874,
  kopGridHeight: 478,
  /** Centered KOP / grid band on the 1440×784 artboard. */
  kopBandX: (BEALLS_V2_ARTBOARD.width - 874) / 2,
  kopBandY: (BEALLS_V2_ARTBOARD.height - 478) / 2,
  railWidth: 213,
  railTop: 160,
  crumbsTop: 384,
  metaHorizTop: 248,
  mockupTop: 80,
  mockupHeight: 643,
  copyBottom: 624,
} as const;

/**
 * Map Figma X on the 1440 artboard into the center-8 content stage (cols 3–10).
 * Parent must be `.contentStage` at ≥1025px.
 */
function contentX(value: number) {
  return `calc(${value} / ${BEALLS_V2_ARTBOARD.width} * 100%)`;
}

function contentW(value: number) {
  return `calc(${value} / ${BEALLS_V2_ARTBOARD.width} * 100%)`;
}

function stageY(value: number) {
  return `${(value / BEALLS_V2_ARTBOARD.height) * 100}%`;
}

/** CSS custom properties for BeallsV2FrameShell. */
export function beallsV2FrameShellVars(): CSSProperties {
  return {
    "--frame-copy-left": "var(--site-grid-copy-start-in-content)",
    "--frame-copy-width": "var(--site-grid-copy-width)",
    "--frame-kop-grid-height-progress": String(
      BEALLS_V2_SLOTS.kopGridHeight / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-meta-horiz-top": stageY(BEALLS_V2_SLOTS.metaHorizTop),
    "--frame-copy-intro-top": stageY(BEALLS_V2_SLOTS.copyIntroTop),
    "--frame-copy-intro-secondary-top": stageY(
      BEALLS_V2_SLOTS.copyIntroSecondaryTop,
    ),
    "--frame-copy-panel-caption-progress": String(
      BEALLS_V2_SLOTS.copyPanelCaptionTop / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-brand-arch-logos-top-progress": String(
      BEALLS_V2_SLOTS.brandArchLogosTop / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-brand-arch-logos-aspect": `${BEALLS_V2_SLOTS.brandArchLogosWidth} / ${BEALLS_V2_SLOTS.brandArchLogosHeight}`,
    "--frame-carousel-top-progress": String(
      BEALLS_V2_SLOTS.carouselTop / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-carousel-height-progress": String(
      BEALLS_V2_SLOTS.carouselViewportHeight / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-carousel-slide-width": String(BEALLS_V2_SLOTS.carouselSlideWidth),
    "--frame-kop-grid-aspect": `${BEALLS_V2_SLOTS.kopGridWidth} / ${BEALLS_V2_SLOTS.kopGridHeight}`,
    "--frame-kop-grid-width": String(BEALLS_V2_SLOTS.kopGridWidth),
    "--frame-kop-grid-height": String(BEALLS_V2_SLOTS.kopGridHeight),
    "--frame-kop-band-x": String(BEALLS_V2_SLOTS.kopBandX),
    "--frame-kop-band-y": String(BEALLS_V2_SLOTS.kopBandY),
    "--frame-artboard-width": String(BEALLS_V2_ARTBOARD.width),
    "--frame-kop-artboard-height": String(BEALLS_V2_ARTBOARD.height),
    "--frame-mockup-top-progress": String(
      BEALLS_V2_SLOTS.mockupTop / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-mockup-height-progress": String(
      BEALLS_V2_SLOTS.mockupHeight / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-mockup-left": contentX(BEALLS_V2_SLOTS.contentInsetX),
    "--frame-mockup-width": contentW(BEALLS_V2_SLOTS.contentWidth),
    "--frame-copy-bottom": stageY(
      BEALLS_V2_ARTBOARD.height - BEALLS_V2_SLOTS.copyBottom,
    ),
  } as CSSProperties;
}

/** Side-rail overlay — mid col 1 through end of col 2. */
export function beallsV2RailOverlayVars(): CSSProperties {
  return {
    "--frame-rail-left": "var(--site-grid-rail-left)",
    "--frame-rail-width": "var(--site-grid-rail-width)",
    "--frame-rail-top-progress": String(
      BEALLS_V2_SLOTS.railTop / BEALLS_V2_ARTBOARD.height,
    ),
    "--frame-crumbs-progress": String(
      BEALLS_V2_SLOTS.crumbsTop / BEALLS_V2_ARTBOARD.height,
    ),
  } as CSSProperties;
}
