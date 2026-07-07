/** Figma Florida email mockups (154:13053) — 1268×700 canvas. */
export const FLORIDA_EMAIL_PANEL = {
  width: 1268,
  height: 700,
  background: "#0ad8e5",
  svg: "/motion/BFemailMockup.svg",
  poster: "/work/bealls/florida/email.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const FLORIDA_EMAIL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const FLORIDA_EMAIL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "florida-email-mockup")`. */
export const FLORIDA_EMAIL_SCOPED_ID_PREFIX = "florida-email-mockup--";

/** Three email mockup groups in the Figma export — left to right. */
export const FLORIDA_EMAIL_FRAME_IDS = [
  "BF_Email_Bottom",
  "BF_Email_Middle",
  "BF_Email_Top",
] as const;

/** Root group containing all email mockups (stable pointer layer). */
export const FLORIDA_EMAIL_HIT_LAYER_ID = "Bealls_Florida_-_Email_Mockups";

/**
 * Frame slide-in ends at 20.03% of 3s — used only for scroll choreography reference.
 * Hover replay uses `skipFrameRootReplay` (not seek) so content plays from 0ms.
 */
export const FLORIDA_EMAIL_SLIDE_IN_END_MS = 601;

/** Frame translate within the SVG root — used for scale pivot + hit-layer placement. */
export const FLORIDA_EMAIL_FRAME_POSITIONS: Record<
  (typeof FLORIDA_EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  BF_Email_Bottom: { x: 257, y: 52 },
  BF_Email_Middle: { x: 515, y: -376 },
  BF_Email_Top: { x: 773, y: -954 },
};

/**
 * Pointer hit rect per email in frame-local coords (only the slice visible in the 700px canvas).
 * Combined with frame positions on the stable hit layer so hover does not scale with content.
 */
export const FLORIDA_EMAIL_SLOT_SIZE: Record<
  (typeof FLORIDA_EMAIL_FRAME_IDS)[number],
  { width: number; height: number; x?: number; y?: number }
> = {
  BF_Email_Bottom: { x: 0, y: 0, width: 238, height: 648 },
  BF_Email_Middle: { x: 0, y: 376, width: 238, height: 520 },
  BF_Email_Top: { x: 0, y: 954, width: 238, height: 622 },
};

/** Slide-in pivot from Figma BF_Email_* keyframes (local coords). */
export const FLORIDA_EMAIL_SCALE_ORIGIN: Record<
  (typeof FLORIDA_EMAIL_FRAME_IDS)[number],
  { cx: number; cy: number }
> = {
  BF_Email_Bottom: { cx: 119, cy: 788 },
  BF_Email_Middle: { cx: 119, cy: 788 },
  BF_Email_Top: { cx: 119, cy: 788 },
};
