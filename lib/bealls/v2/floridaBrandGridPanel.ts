/**
 * Figma Florida KOP slot (782:38790) — 874×478.
 * Motion from BFBrandGrid.svg, scaled into the v2 artboard.
 */
export const BEALLS_V2_FLORIDA_BRAND_GRID_PANEL = {
  width: 874,
  height: 478,
  svg: "/work/bealls/v2/kop/florida-brand-grid.svg?v=grid-fit-2",
  poster: "/work/bealls/v2/panels/14-florida-kop.png",
  posterWidth: 1748,
  posterHeight: 956,
  /** Longest keyframe duration in BFBrandGrid.svg. */
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-florida-brand-grid")`. */
export const BEALLS_V2_FLORIDA_BRAND_GRID_SCOPED_ID_PREFIX =
  "bealls-v2-florida-brand-grid--";

/** Nine KOP frame groups — row-major from top-left (BFBrandGrid ids). */
export const BEALLS_V2_FLORIDA_BRAND_GRID_CELL_FRAME_IDS = [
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

/**
 * Cell canvas in BFBrandGrid.svg local coords (pre-scale).
 * Hover clips must use these — not the display-scaled Figma size.
 */
export const BEALLS_V2_FLORIDA_BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; hover wiring adds a fixed 409×216 clip. */
export const BEALLS_V2_FLORIDA_BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "BF_KOP_Frame_1",
  "BF_KOP_Frame_4",
  "BF_KOP_Frame_7",
  "BF_KOP_Frame_9",
] as const;
