/** Figma Florida brand grid (196:18458) — 1268×688 canvas. */
export const FLORIDA_BRAND_GRID_PANEL = {
  width: 1268,
  height: 688,
  svg: "/motion/BFBrandGrid.svg",
  poster: "/work/bealls/florida/brand-grid.png",
  posterWidth: 2536,
  posterHeight: 1376,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const FLORIDA_BRAND_GRID_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const FLORIDA_BRAND_GRID_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "florida-brand-grid")`. */
export const FLORIDA_BRAND_GRID_SCOPED_ID_PREFIX = "florida-brand-grid--";

/** Nine KOP frame groups — one per grid cell (row-major from top-left). */
export const FLORIDA_BRAND_GRID_CELL_FRAME_IDS = [
  "BF_KOP_Frame_1",
  "BF_KOP_Frame_4",
  "BF_KOP_Frame_3",
  "BF_KOP_Frame_2",
  "BF_KOP_Frame_8",
  "BF_KOP_Frame_7",
  "BF_KOP_Frame_9",
  "BF_KOP_Frame_5",
  "BF_KOP_Frame_6",
] as const;

/** Cell canvas in the Figma export — matches clip rect on clipped frames. */
export const FLORIDA_BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; others clip hover scale to the cell bounds. */
export const FLORIDA_BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "BF_KOP_Frame_1",
  "BF_KOP_Frame_4",
  "BF_KOP_Frame_7",
  "BF_KOP_Frame_9",
] as const;
