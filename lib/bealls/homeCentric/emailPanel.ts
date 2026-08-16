/** Figma Home Centric email mockups — 1268×700 canvas. */
export const HOME_CENTRIC_EMAIL_PANEL = {
  width: 1268,
  height: 700,
  background: "#1D2E10",
  svg: "/motion/HCEmailMockups.svg",
  poster: "/work/bealls/home-centric/email.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 5000,
} as const;

/** Preload when panel is ~one viewport away. */
export const HOME_CENTRIC_EMAIL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const HOME_CENTRIC_EMAIL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "home-centric-email-mockup")`. */
export const HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX = "home-centric-email-mockup--";

/**
 * Outer email wrappers with `transform="translate(...)"` — same shape as
 * Florida `BF_Email_*` / Bealls `E-mail_*` (scaleOuterWrapper + external hits).
 */
export const HOME_CENTRIC_EMAIL_FRAME_IDS = [
  "HomeCentric_E-mail_bottom",
  "HomeCentric_E-mail_2",
  "HomeCentric_E-mail_top",
] as const;

/** Root group containing all email mockups (stable pointer layer). */
export const HOME_CENTRIC_EMAIL_HIT_LAYER_ID = "Home_Centric_-_Email_Mockups";

/** Seek content replay after horizontal scale-in completes (12.04% of 5s). */
export const HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  number
> = {
  "HomeCentric_E-mail_bottom": 602,
  "HomeCentric_E-mail_2": 602,
  "HomeCentric_E-mail_top": 602,
};

/** Frame translate within the SVG root — used for scale pivot + hit-layer placement. */
export const HOME_CENTRIC_EMAIL_FRAME_POSITIONS: Record<
  (typeof HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  "HomeCentric_E-mail_bottom": { x: 259, y: 65.918 },
  "HomeCentric_E-mail_2": { x: 514, y: -38.082 },
  "HomeCentric_E-mail_top": { x: 769, y: -0.082 },
};

/**
 * Pointer hit rect per email in frame-local coords (only the slice visible in the 700px canvas).
 * Combined with frame positions on the stable hit layer so hover does not scale with content.
 */
export const HOME_CENTRIC_EMAIL_SLOT_SIZE: Record<
  (typeof HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { width: number; height: number; x?: number; y?: number }
> = {
  "HomeCentric_E-mail_bottom": { x: 0, y: 0, width: 238.015, height: 634.082 },
  "HomeCentric_E-mail_2": { x: 0, y: 38.082, width: 239, height: 700 },
  "HomeCentric_E-mail_top": { x: 0, y: 0, width: 238, height: 467 },
};

/** Hover scale pivot in frame-local coords (matches Figma scale-in pivots). */
export const HOME_CENTRIC_EMAIL_SCALE_ORIGIN: Record<
  (typeof HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { cx: number; cy: number }
> = {
  "HomeCentric_E-mail_bottom": { cx: 119.0075, cy: 351 },
  "HomeCentric_E-mail_2": { cx: 119.5, cy: 388 },
  "HomeCentric_E-mail_top": { cx: 119, cy: 233.5 },
};
