/** Figma Florida poster mockups — 1268×714 canvas. */
export const FLORIDA_POSTER_MOCKUPS_PANEL = {
  width: 1268,
  height: 714,
  background: "#005175",
  svg: "/motion/BFPosterMockups.svg",
  poster: "/work/bealls/florida/mockup-1.png",
  posterWidth: 2536,
  posterHeight: 1427,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "florida-poster-mockups")`. */
export const FLORIDA_POSTER_MOCKUPS_SCOPED_ID_PREFIX = "florida-poster-mockups--";

/** Four poster groups — left to right. */
export const FLORIDA_POSTER_MOCKUPS_FRAME_IDS = [
  "Mockup_Image_1",
  "Mockup_Image_2",
  "Mockup_Image_3",
  "Mockup_Image_4",
] as const;

/** Poster canvas in the Figma export. */
export const FLORIDA_POSTER_MOCKUPS_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 285.3,
  height: 285.3,
} as const;

/** Slide-in pivot from Figma Mockup_Image_* keyframes (bottom edge, local coords). */
export const FLORIDA_POSTER_MOCKUPS_SCALE_ORIGIN = {
  cx: 142.65,
  cy: 142.65,
} as const;

/** Root group containing poster mockups. */
export const FLORIDA_POSTER_MOCKUPS_HIT_LAYER_ID = "BF_Mockup_Frame";

/** Seek content replay after horizontal slide-in completes (13.37% of 3s). */
export const FLORIDA_POSTER_MOCKUPS_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof FLORIDA_POSTER_MOCKUPS_FRAME_IDS)[number],
  number
> = {
  Mockup_Image_1: 401,
  Mockup_Image_2: 401,
  Mockup_Image_3: 401,
  Mockup_Image_4: 401,
};

/** Poster group translate within the grid root. */
export const FLORIDA_POSTER_MOCKUPS_POSITIONS: Record<
  (typeof FLORIDA_POSTER_MOCKUPS_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Mockup_Image_1: { x: 39.625, y: 206.05 },
  Mockup_Image_2: { x: 339.189, y: 206.05 },
  Mockup_Image_3: { x: 638.755, y: 206.05 },
  Mockup_Image_4: { x: 943.075, y: 206.05 },
};

/** Center band — middle 10% of the viewport. */
export const FLORIDA_POSTER_MOCKUPS_CENTER_IO = {
  rootMargin: "-45% 0px -45% 0px",
  threshold: 0,
} as const;
