/** Figma poster grid (154:14786) — 1268×700 canvas. */
export const BEALLS_POSTER_GRID_PANEL = {
  width: 1268,
  height: 700,
  background: "#faf6e9",
  svg: "/motion/bealls-poster-grid.svg",
  video: "/work/bealls/bealls/poster-grid-loop.mp4",
  poster: "/work/bealls/bealls/poster-grid.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 2000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "poster-grid")`. */
export const POSTER_GRID_SCOPED_ID_PREFIX = "poster-grid--";

/** Eight poster groups — row-major from top-left. */
export const POSTER_GRID_FRAME_IDS = [
  "Poster_1",
  "Poster_2",
  "Poster_3",
  "Poster_4",
  "Poster_5",
  "Poster_6",
  "Poster_7",
  "Poster_8",
] as const;

/** Poster canvas in the Figma export. */
export const POSTER_GRID_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 257.994,
  height: 257.994,
} as const;

/** Slide-in pivot from Figma Poster_* keyframes (bottom edge, local coords). */
export const POSTER_GRID_SCALE_ORIGIN = {
  cx: 128.997,
  cy: 128.997,
} as const;

/** Root group containing posters and drop-shadow layers. */
export const POSTER_GRID_HIT_LAYER_ID = "Bealls_-_Poster_Grid";

/** Seek content replay after horizontal slide-in completes (20.1% of 2s). */
export const POSTER_GRID_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof POSTER_GRID_FRAME_IDS)[number],
  number
> = {
  Poster_1: 402,
  Poster_2: 402,
  Poster_3: 402,
  Poster_4: 402,
  Poster_5: 402,
  Poster_6: 402,
  Poster_7: 402,
  Poster_8: 402,
};

/** External multiply-blend shadow group per poster (sibling of Poster_* in SVG). */
export const POSTER_GRID_SHADOW_GROUP_IDS: Record<
  (typeof POSTER_GRID_FRAME_IDS)[number],
  readonly [string]
> = {
  Poster_1: ["Group_2"],
  Poster_2: ["Group_4"],
  Poster_3: ["Group_6"],
  Poster_4: ["Group_8"],
  Poster_5: ["Group"],
  Poster_6: ["Group_3"],
  Poster_7: ["Group_5"],
  Poster_8: ["Group_7"],
};

/** Poster group translate within the grid root. */
export const POSTER_GRID_POSITIONS: Record<
  (typeof POSTER_GRID_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Poster_1: { x: 67, y: 79.7322 },
  Poster_2: { x: 360.013, y: 80.0547 },
  Poster_3: { x: 653, y: 79.7322 },
  Poster_4: { x: 947, y: 80.0544 },
  Poster_5: { x: 66.6768, y: 367.618 },
  Poster_6: { x: 360, y: 367.732 },
  Poster_7: { x: 653.374, y: 367.882 },
  Poster_8: { x: 946.685, y: 367.854 },
};

/** Center band — middle 10% of the viewport. */
export const POSTER_GRID_CENTER_IO = {
  rootMargin: "-45% 0px -45% 0px",
  threshold: 0,
} as const;
