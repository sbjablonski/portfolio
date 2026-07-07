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

/** Scoped id prefix from `scopeSvgIds(..., "brand-grid")`. */
export const BRAND_GRID_SCOPED_ID_PREFIX = "brand-grid--";

/** Nine KOP frame groups — one per grid cell (row-major from top-left). */
export const BRAND_GRID_CELL_FRAME_IDS = [
  "Bealls_KOP_Frame_6",
  "Bealls_KOP_Frame_9",
  "Bealls_KOP_Frame_10",
  "Bealls_KOP_Frame_1",
  "Bealls_KOP_Frame_5",
  "Bealls_KOP_Frame_7",
  "Bealls_KOP_Frame_2",
  "Bealls_KOP_Frame_4",
  "Bealls_KOP_Frame_3",
] as const;

/** Cell canvas in the Figma export — matches clip rect on clipped frames. */
export const BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; others clip hover scale to the cell bounds. */
export const BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "Bealls_KOP_Frame_6",
  "Bealls_KOP_Frame_9",
] as const;
