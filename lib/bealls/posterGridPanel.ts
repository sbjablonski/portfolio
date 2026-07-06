/** Figma poster grid (154:14786) — 1268×700 canvas. */
export const BEALLS_POSTER_GRID_PANEL = {
  width: 1268,
  height: 700,
  background: "#faf6e9",
  video: "/work/bealls/bealls/poster-grid-loop.mp4",
  poster: "/work/bealls/bealls/poster-grid.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 2000,
} as const;

/** Center band — middle 10% of the viewport. */
export const POSTER_GRID_CENTER_IO = {
  rootMargin: "-45% 0px -45% 0px",
  threshold: 0,
} as const;
