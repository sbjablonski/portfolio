/** Figma Florida social posts — 1440×784 artboard (BFSocialMockups.svg). */
export const FLORIDA_SOCIAL_PANEL = {
  width: 1440,
  height: 784,
  background: "#1296d3",
  svg: "/motion/BFSocialMockups.svg?v=social-fit-8",
  poster: "/work/bealls/florida/social.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const FLORIDA_SOCIAL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll observer callbacks. */
export const FLORIDA_SOCIAL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "florida-social-mockups")`. */
export const FLORIDA_SOCIAL_SCOPED_ID_PREFIX = "florida-social-mockups--";

/** Eight post groups — row-major from top-left. */
export const FLORIDA_SOCIAL_POST_FRAME_IDS = [
  "Post_1",
  "Post_2",
  "Post_3",
  "Post_4",
  "Post_5",
  "Post_6",
  "Post_7",
  "Post_8",
] as const;

/** Grid slot per post — white card path is 200×300. */
export const FLORIDA_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 200,
  height: 300,
} as const;

/** Pop-in pivot from Figma Post_* keyframes (local coords). */
export const FLORIDA_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 100.5,
  cy: 150.5,
} as const;

/** Root group containing all posts. */
export const FLORIDA_SOCIAL_FRAME_ID = "Bealls_Florida_-_Social_Posts";

/** Seek post content replay after pop-in (scale-complete % of 3s). */
export const FLORIDA_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 959,
  Post_2: 1152,
  Post_3: 1301,
  Post_4: 1463,
  Post_5: 959,
  Post_6: 1141,
  Post_7: 1301,
  Post_8: 1463,
};

/** Post group translate within the root group. */
export const FLORIDA_SOCIAL_POST_POSITIONS: Record<
  (typeof FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 0, y: 0 },
  Post_2: { x: 221, y: 0 },
  Post_3: { x: 442, y: 0 },
  Post_4: { x: 663, y: 0 },
  Post_5: { x: 0, y: 317 },
  Post_6: { x: 221, y: 317 },
  Post_7: { x: 442, y: 317 },
  Post_8: { x: 663, y: 317 },
};

/** Per-post scale pivot overrides from Figma keyframes. */
export const FLORIDA_SOCIAL_POST_SCALE_ORIGIN_PER_CELL: Record<
  string,
  { cx: number; cy: number }
> = {
  Post_7: { cx: 101, cy: 150.5 },
  Post_8: { cx: 101, cy: 150.5 },
};
