/**
 * Figma Home Centric KOP slot (782:48713) — 874×478.
 * Motion from HCBrandGrid.svg, scaled into the v2 artboard.
 */
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL = {
  width: 874,
  height: 478,
  svg: "/work/bealls/v2/kop/home-centric-brand-grid.svg?v=grid-fit-1",
  poster: "/work/bealls/v2/panels/22-hc-kop.png",
  posterWidth: 1748,
  posterHeight: 956,
  /** Longest keyframe duration in HCBrandGrid.svg. */
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-hc-brand-grid")`. */
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX =
  "bealls-v2-hc-brand-grid--";

/** Nine KOP frame groups — row-major from top-left (HCBrandGrid ids). */
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS = [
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

/**
 * Cell canvas in HCBrandGrid.svg local coords (pre-scale).
 * Hover clips must use these — not the display-scaled Figma size.
 */
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; hover wiring adds a fixed 409×216 clip. */
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "HC_KOP_Frame_2",
  "HC_KOP_Frame_6",
] as const;
