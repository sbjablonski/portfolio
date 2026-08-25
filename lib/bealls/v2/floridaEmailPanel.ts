import { BEALLS_V2_FLORIDA_EMAIL_LAYOUT } from "@/lib/bealls/v2/sanitizeFloridaEmailSvg";
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";

/** BFemailMockup.svg remapped to Figma 782:45675 (1440×784). */
export const BEALLS_V2_FLORIDA_EMAIL_PANEL = {
  width: BEALLS_V2_FLORIDA_EMAIL_LAYOUT.artboard.width,
  height: BEALLS_V2_FLORIDA_EMAIL_LAYOUT.artboard.height,
  background: "#0ad8e5",
  svg: "/work/bealls/v2/email/florida-email.svg?v=email-fit-4",
  poster: "/work/bealls/v2/panels/20-florida-email.png",
  posterWidth: 2880,
  posterHeight: 1568,
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-florida-email")`. */
export const BEALLS_V2_FLORIDA_EMAIL_SCOPED_ID_PREFIX =
  "bealls-v2-florida-email--";

/** Three email mockups — left / center / right. */
export const BEALLS_V2_FLORIDA_EMAIL_FRAME_IDS = [
  "BF_Email_Bottom",
  "BF_Email_Middle",
  "BF_Email_Top",
] as const;

/** Root group containing all email mockups. */
export const BEALLS_V2_FLORIDA_EMAIL_HIT_LAYER_ID =
  "Bealls_Florida_-_Email_Mockups";

const S = BEALLS_V2_FLORIDA_EMAIL_LAYOUT.scale;
const LOCAL_W = BEALLS_V2_FLORIDA_EMAIL_LAYOUT.localWidth;
const LOCAL_H = BEALLS_V2_FLORIDA_EMAIL_LAYOUT.localHeight;

/** Hit target in artboard space after Figma placement scale. */
export const BEALLS_V2_FLORIDA_EMAIL_SLOT_SIZE = {
  width: LOCAL_W * S,
  height: LOCAL_H * S,
} as const;

/** Hover scale pivot — center of each email in artboard space relative to slot origin. */
export const BEALLS_V2_FLORIDA_EMAIL_SCALE_ORIGIN = {
  cx: (LOCAL_W * S) / 2,
  cy: (LOCAL_H * S) / 2,
} as const;

/** Email group translate within the artboard (Figma slots). */
export const BEALLS_V2_FLORIDA_EMAIL_POSITIONS: Record<
  (typeof BEALLS_V2_FLORIDA_EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  BF_Email_Bottom: { x: 283, y: 83 },
  BF_Email_Middle: { x: 617, y: -608 },
  BF_Email_Top: { x: 951, y: -1320 },
};

/** Seek content replay after horizontal scale-in (~20.03% of 3s). */
export const BEALLS_V2_FLORIDA_EMAIL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_FLORIDA_EMAIL_FRAME_IDS)[number],
  number
> = {
  BF_Email_Bottom: 601,
  BF_Email_Middle: 601,
  BF_Email_Top: 601,
};

/**
 * Tight to the three email columns horizontally; full 784 artboard height
 * so tall emails stay clipped like Figma (782:45675).
 */
export const BEALLS_V2_FLORIDA_EMAIL_PANEL_VIEWBOX: PanelViewBox = {
  x: BEALLS_V2_FLORIDA_EMAIL_POSITIONS.BF_Email_Bottom.x,
  y: 0,
  width:
    BEALLS_V2_FLORIDA_EMAIL_POSITIONS.BF_Email_Top.x +
    BEALLS_V2_FLORIDA_EMAIL_SLOT_SIZE.width -
    BEALLS_V2_FLORIDA_EMAIL_POSITIONS.BF_Email_Bottom.x,
  height: BEALLS_V2_FLORIDA_EMAIL_PANEL.height,
};

/** Email trio / artboard height — cols 3–10, meet fit. */
export const BEALLS_V2_FLORIDA_EMAIL_PANEL_ASPECT =
  `${BEALLS_V2_FLORIDA_EMAIL_PANEL_VIEWBOX.width} / ${BEALLS_V2_FLORIDA_EMAIL_PANEL_VIEWBOX.height}` as const;
