/** Figma Home Centric social posts — 1268×700 canvas. */
export const HOME_CENTRIC_SOCIAL_PANEL = {
  width: 1268,
  height: 700,
  background: "#78bd43",
  svg: "/motion/HCSocialMockups.svg",
  poster: "/work/bealls/home-centric/social.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const HOME_CENTRIC_SOCIAL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll observer callbacks. */
export const HOME_CENTRIC_SOCIAL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "home-centric-social-mockups")`. */
export const HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX = "home-centric-social-mockups--";

/** Four post groups — left to right. */
export const HOME_CENTRIC_SOCIAL_POST_FRAME_IDS = [
  "Post_1",
  "Post_2",
  "Post_3",
  "Post_4",
] as const;

/** Grid slot per post in the Figma export (local post coords, origin top-left). */
export const HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 252,
  height: 366,
} as const;

/** Pop-in pivot from Figma Post_* keyframes (translate center in local coords). */
export const HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 125.809,
  cy: 183.084,
} as const;

/** Root group containing all posts. */
export const HOME_CENTRIC_SOCIAL_FRAME_ID = "Home_Centric_-_Social_Animation";

/** Post group translate within the SVG root. */
export const HOME_CENTRIC_SOCIAL_POST_POSITIONS: Record<
  (typeof HOME_CENTRIC_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 142, y: 167.477 },
  Post_2: { x: 377.271, y: 167.477 },
  Post_3: { x: 634.833, y: 167.477 },
  Post_4: { x: 892.396, y: 167.477 },
};

/** Per-post scale pivot overrides from Figma keyframes. */
export const HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL: Record<
  string,
  { cx: number; cy: number }
> = {
  Post_1: { cx: 107.457, cy: 166.851 },
};
