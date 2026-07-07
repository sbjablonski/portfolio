/** Figma brand grid (154:13878) — 1268×724 canvas. */
export const BEALLS_BRAND_GRID_PANEL = {
  width: 1268,
  height: 724,
  svg: "/motion/BeallsBrandGrid.svg",
  poster: "/work/bealls/bealls/brand-grid.png",
  posterWidth: 2536,
  posterHeight: 1448,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 1330,
} as const;

/** Preload when panel is ~one viewport away. */
export const BRAND_GRID_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const BRAND_GRID_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;
