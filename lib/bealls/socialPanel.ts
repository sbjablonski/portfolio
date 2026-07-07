/** Figma social panel (154:14159) — 1268×700 canvas. */
export const BEALLS_SOCIAL_PANEL = {
  width: 1268,
  height: 700,
  background: "#f28888",
  svg: "/motion/BeallsSocialMockups.svg",
  video: "/work/bealls/bealls/social-loop.mp4",
  poster: "/work/bealls/bealls/social.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const SOCIAL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll observer callbacks. */
export const SOCIAL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "social-mockups")`. */
export const SOCIAL_SCOPED_ID_PREFIX = "social-mockups--";

/** Eight post groups — row-major from top-left. */
export const SOCIAL_POST_FRAME_IDS = [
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
export const SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 198,
  height: 287,
} as const;

/** Pop-in pivot from Figma Post_* keyframes (translate center in local coords). */
export const SOCIAL_POST_SCALE_ORIGIN = {
  cx: 88.5,
  cy: 131,
} as const;

/** Frame group containing all posts (translate relative to SVG root). */
export const SOCIAL_FRAME_ID = "Frame";

/**
 * Seek post content replay on the shared 3s timeline.
 * Most posts: scale-complete time (pop-in done, square beat still ahead).
 * Column-4 posts (4, 8): content runs during late scale-up, so seek shadow-strip
 * start (28.38%) instead — at scale-complete the square slide is already finished.
 */
export const SOCIAL_POST_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 959,
  Post_2: 1152,
  Post_3: 1306,
  Post_4: 851,
  Post_5: 959,
  Post_6: 1141,
  Post_7: 1301,
  Post_8: 851,
};

/** Drop-shadow strip under each post — unscaled and hidden for hover duration. */
export const SOCIAL_POST_SHADOW_IDS: Record<
  (typeof SOCIAL_POST_FRAME_IDS)[number],
  readonly [string]
> = {
  Post_1: ["Rectangle_14"],
  Post_2: ["Rectangle_12"],
  Post_3: ["Rectangle_11"],
  Post_4: ["Rectangle_9"],
  Post_5: ["Rectangle_7"],
  Post_6: ["Rectangle_4"],
  Post_7: ["Rectangle_2"],
  Post_8: ["Rectangle"],
};

/** Post group translate within the Frame group. */
export const SOCIAL_POST_POSITIONS: Record<
  (typeof SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 120.852, y: 82.11 },
  Post_2: { x: 318.852, y: 82.11 },
  Post_3: { x: 516.852, y: 84.11 },
  Post_4: { x: 714.852, y: 82.11 },
  Post_5: { x: 120.913, y: 369.11 },
  Post_6: { x: 318.852, y: 369.11 },
  Post_7: { x: 516.852, y: 369.11 },
  Post_8: { x: 714.852, y: 369.11 },
};

/** @deprecated Use SOCIAL_MOCKUPS_CENTER_IO */
export const SOCIAL_MOCKUPS_PLAY_IO = SOCIAL_MOCKUPS_CENTER_IO;
