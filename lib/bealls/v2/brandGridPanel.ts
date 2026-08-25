/**
 * Figma KOP slot (777:18501) — 874×478.
 * Cell animations from BeallsBrandGrid.svg, width-scaled to fit the slot.
 */
export const BEALLS_V2_BRAND_GRID_PANEL = {
  width: 874,
  height: 478,
  svg: "/work/bealls/v2/kop/bealls-brand-grid.svg?v=grid-fit-2",
  poster: "/work/bealls/v2/panels/06-kop.png",
  posterWidth: 1320,
  posterHeight: 704,
  /** Longest keyframe duration in BeallsBrandGrid.svg. */
  animationDurationMs: 1330,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-brand-grid")`. */
export const BEALLS_V2_BRAND_GRID_SCOPED_ID_PREFIX = "bealls-v2-brand-grid--";

/** Nine KOP frame groups — row-major from top-left (BeallsBrandGrid ids). */
export const BEALLS_V2_BRAND_GRID_CELL_FRAME_IDS = [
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

/**
 * Cell canvas in BeallsBrandGrid.svg local coords (pre-scale).
 * Hover clips must use these — not the display-scaled Figma size.
 */
export const BEALLS_V2_BRAND_GRID_CELL_SIZE = {
  width: 409,
  height: 216,
} as const;

/** Frames exported without clip-path; hover wiring adds a fixed 409×216 clip. */
export const BEALLS_V2_BRAND_GRID_UNCLIPPED_FRAME_IDS = [
  "Bealls_KOP_Frame_6",
  "Bealls_KOP_Frame_9",
] as const;
