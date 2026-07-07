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
