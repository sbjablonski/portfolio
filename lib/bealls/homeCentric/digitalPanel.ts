/** Figma Home Centric digital mockups — 1268×700 canvas. */
export const HOME_CENTRIC_DIGITAL_PANEL = {
  width: 1268,
  height: 700,
  svg: "/motion/HCDigitalMockups.svg",
  poster: "/work/bealls/home-centric/mockup-2.png",
  posterWidth: 2536,
  posterHeight: 1400,
  /** Longest keyframe duration in the Figma Motion export. */
  animationDurationMs: 2000,
} as const;

/** Preload when panel is ~one viewport away. */
export const HOME_CENTRIC_DIGITAL_PRELOAD_IO = {
  rootMargin: "100% 0px 100% 0px",
  threshold: 0,
} as const;

/** Center band for scroll observer callbacks. */
export const HOME_CENTRIC_DIGITAL_CENTER_IO = {
  rootMargin: "-40% 0px -40% 0px",
  threshold: 0,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "home-centric-digital-mockups")`. */
export const HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX = "home-centric-digital-mockups--";

/** Four kiosk frames — left to right. */
export const HOME_CENTRIC_DIGITAL_FRAME_IDS = [
  "HC_Mockup_Frame_3",
  "HC_Mockup_Frame_2",
  "HC_Mockup_Frame_4",
  "HC_Mockup_Frame_1",
] as const;

/** Kiosk canvas in the Figma export. */
export const HOME_CENTRIC_DIGITAL_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 178.809,
  height: 357.619,
} as const;

/** Hover scale pivot — kiosk center in frame-local coords. */
export const HOME_CENTRIC_DIGITAL_SCALE_ORIGIN = {
  cx: 89.4045,
  cy: 178.8095,
} as const;

/** Root group containing all kiosk frames. */
export const HOME_CENTRIC_DIGITAL_HIT_LAYER_ID = "Home_Centric_-_Mockup_2";

/** Kiosk frame translate within the SVG root. */
export const HOME_CENTRIC_DIGITAL_POSITIONS: Record<
  (typeof HOME_CENTRIC_DIGITAL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  HC_Mockup_Frame_3: { x: 259, y: 170.918 },
  HC_Mockup_Frame_2: { x: 449.73, y: 170.918 },
  HC_Mockup_Frame_4: { x: 640.46, y: 170.918 },
  HC_Mockup_Frame_1: { x: 831.19, y: 170.918 },
};

/** Seek content replay after each kiosk’s horizontal wipe-in (2s timeline). */
export const HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof HOME_CENTRIC_DIGITAL_FRAME_IDS)[number],
  number
> = {
  HC_Mockup_Frame_3: 401,
  HC_Mockup_Frame_2: 446,
  HC_Mockup_Frame_4: 491,
  HC_Mockup_Frame_1: 536,
};
