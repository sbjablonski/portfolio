/** Figma Florida social posts (210:10480) — 1268×700 canvas. */
export const FLORIDA_SOCIAL_PANEL = {
  width: 1268,
  height: 700,
  background: "#1296d3",
  svg: "/motion/BFSocialMockups.svg",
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

/** Grid slot per post in the Figma export (local post coords, origin top-left). */
export const FLORIDA_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 177,
  height: 287,
} as const;

/** Pop-in pivot from Figma Post_* keyframes (translate center in local coords). */
export const FLORIDA_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 82,
  cy: 127.5,
} as const;

/** Root group containing all posts. */
export const FLORIDA_SOCIAL_FRAME_ID = "Florida_Social_____Video_Export";

/**
 * Seek post content replay on the shared 3s timeline.
 * Column-4 posts (4, 8): seek shadow-strip start (28.38%) — scale-complete is too late.
 */
export const FLORIDA_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 959,
  Post_2: 1152,
  Post_3: 1301,
  Post_4: 851,
  Post_5: 959,
  Post_6: 1141,
  Post_7: 1301,
  Post_8: 851,
};

/** Header strip under each post — unscaled and hidden for hover duration. */
export const FLORIDA_SOCIAL_POST_SHADOW_IDS: Record<
  (typeof FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  readonly [string]
> = {
  Post_1: ["Rectangle_12"],
  Post_2: ["Rectangle_10"],
  Post_3: ["Rectangle_9"],
  Post_4: ["Rectangle_7"],
  Post_5: ["Rectangle_6"],
  Post_6: ["Rectangle_4"],
  Post_7: ["Rectangle_3"],
  Post_8: ["Rectangle"],
};

/** Post group translate within the SVG root. */
export const FLORIDA_SOCIAL_POST_POSITIONS: Record<
  (typeof FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 262, y: 91.0909 },
  Post_2: { x: 455, y: 92 },
  Post_3: { x: 651, y: 88 },
  Post_4: { x: 846, y: 88 },
  Post_5: { x: 260, y: 362 },
  Post_6: { x: 455, y: 362 },
  Post_7: { x: 651, y: 362 },
  Post_8: { x: 846, y: 362 },
};

/** Per-post scale pivot overrides from Figma keyframes. */
export const FLORIDA_SOCIAL_POST_SCALE_ORIGIN_PER_CELL: Record<
  string,
  { cx: number; cy: number }
> = {
  Post_1: { cx: 80.5, cy: 124.409 },
  Post_8: { cx: 82.5, cy: 127.5 },
};
