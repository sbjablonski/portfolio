/** Figma Home Centric brand grid — 1268×688 canvas (SVG cell gaps; CSS item gap is --spacing-tile-gap). */
export const HOME_CENTRIC_BRAND_GRID_PANEL = {
  width: 1268,
  height: 688,
  svg: "/motion/HCBrandGrid.svg",
  poster: "/work/bealls/home-centric/kop.png",
  posterWidth: 2536,
  posterHeight: 1376,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const HOME_CENTRIC_BRAND_GRID_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const HOME_CENTRIC_BRAND_GRID_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "home-centric-brand-grid")`. */
export const HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX = "home-centric-brand-grid--";

/** Nine KOP frame groups — one per grid cell (row-major from top-left). */
export const HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS = [
  "HC_KOP_Frame_2",
  "HC_KOP_Frame_6",
  "HC_KOP_Frame_8",
  "HC_KOP_Frame_1",
  "HC_KOP_Frame_4",
  "HC_KOP_Frame_7",
  "HC_KOP_Frame_3",
  "HC_KOP_Frame_5",
  "HC_KOP_Frame_9",
] as const;

/** Cell canvas in the Figma export — matches clip rect on clipped frames. */
export const HOME_CENTRIC_BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; others clip hover scale to the cell bounds. */
export const HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "HC_KOP_Frame_2",
  "HC_KOP_Frame_6",
] as const;
