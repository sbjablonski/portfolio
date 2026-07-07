/** Figma email mockups (154:12547) — 1268×700 canvas. */
export const BEALLS_EMAIL_PANEL = {
  width: 1268,
  height: 700,
  background: "#ff9ef2",
  svg: "/motion/BeallsEmailMockup.svg",
  poster: "/work/bealls/bealls/email.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 3000,
} as const;

/** Preload when panel is ~one viewport away. */
export const EMAIL_MOCKUPS_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll play trigger. */
export const EMAIL_MOCKUPS_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "email-mockup")`. */
export const EMAIL_SCOPED_ID_PREFIX = "email-mockup--";

/** Three email mockup groups in the Figma export. */
export const EMAIL_FRAME_IDS = [
  "E-mail_middle",
  "E-mail_bottom",
  "Frame_2147226233",
] as const;

/** Root group containing all email mockups. */
export const EMAIL_HIT_LAYER_ID = "Bealls_Email";

/** Seek content replay after horizontal scale-in completes (16.73% of 3s). */
export const EMAIL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof EMAIL_FRAME_IDS)[number],
  number
> = {
  "E-mail_middle": 502,
  "E-mail_bottom": 502,
  Frame_2147226233: 502,
};

/** Hit target and scale pivot per email frame (local coords). */
export const EMAIL_SLOT_SIZE: Record<
  (typeof EMAIL_FRAME_IDS)[number],
  { width: number; height: number; x?: number; y?: number }
> = {
  "E-mail_middle": { width: 238, height: 896 },
  "E-mail_bottom": { width: 238, height: 728 },
  Frame_2147226233: { width: 237, height: 733 },
};

export const EMAIL_SCALE_ORIGIN: Record<
  (typeof EMAIL_FRAME_IDS)[number],
  { cx: number; cy: number }
> = {
  "E-mail_middle": { cx: 119, cy: 448 },
  "E-mail_bottom": { cx: 119, cy: 364 },
  Frame_2147226233: { cx: 118.5, cy: 366.5 },
};

/** Email group translate within the SVG root. */
export const EMAIL_POSITIONS: Record<
  (typeof EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  "E-mail_middle": { x: 510, y: -52 },
  "E-mail_bottom": { x: 249, y: 37 },
  Frame_2147226233: { x: 774, y: -161 },
};
