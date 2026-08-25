import { BEALLS_V2_EMAIL_LAYOUT } from "@/lib/bealls/v2/sanitizeEmailSvg";
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";

/** BeallsEmail.svg remapped to Figma 782:42926 (1440×784). */
export const BEALLS_V2_EMAIL_PANEL = {
  width: BEALLS_V2_EMAIL_LAYOUT.artboard.width,
  height: BEALLS_V2_EMAIL_LAYOUT.artboard.height,
  background: "#ff9ef2",
  svg: "/work/bealls/v2/email/bealls-email.svg?v=email-fit-4",
  poster: "/work/bealls/v2/panels/12-email.png",
  posterWidth: 1320,
  posterHeight: 704,
  /** Longest keyframe duration in BeallsEmail.svg. */
  animationDurationMs: 1596,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-email")`. */
export const BEALLS_V2_EMAIL_SCOPED_ID_PREFIX = "bealls-v2-email--";

/** Three email mockups — left / center / right (Figma E-mail 1–3). */
export const BEALLS_V2_EMAIL_FRAME_IDS = [
  "E-mail_bottom",
  "E-mail_middle",
  "E-mail_3",
] as const;

/** Root group containing all email mockups. */
export const BEALLS_V2_EMAIL_HIT_LAYER_ID = "Bealls_Email";

const S = BEALLS_V2_EMAIL_LAYOUT.scale;
const LOCAL_W = 238;
const LOCAL_H = 1565.45;

/** Hit target in artboard space after Figma placement scale. */
export const BEALLS_V2_EMAIL_SLOT_SIZE = {
  width: LOCAL_W * S,
  height: LOCAL_H * S,
} as const;

/** Hover scale pivot — center of each email in artboard space relative to slot origin. */
export const BEALLS_V2_EMAIL_SCALE_ORIGIN = {
  cx: (LOCAL_W * S) / 2,
  cy: (LOCAL_H * S) / 2,
} as const;

/** Email group translate within the artboard (Figma slots). */
export const BEALLS_V2_EMAIL_POSITIONS: Record<
  (typeof BEALLS_V2_EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  "E-mail_bottom": { x: 283.32373046875, y: 82 },
  "E-mail_middle": { x: 617, y: -542 },
  "E-mail_3": { x: 951, y: -1390 },
};

/** Seek content replay after horizontal scale-in (~31.45% of 1.596s). */
export const BEALLS_V2_EMAIL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_EMAIL_FRAME_IDS)[number],
  number
> = {
  "E-mail_bottom": 502,
  "E-mail_middle": 502,
  "E-mail_3": 502,
};

/**
 * Tight to the three email columns horizontally; full 784 artboard height
 * so tall emails stay clipped like Figma (782:42926).
 */
export const BEALLS_V2_EMAIL_PANEL_VIEWBOX: PanelViewBox = {
  x: BEALLS_V2_EMAIL_POSITIONS["E-mail_bottom"].x,
  y: 0,
  width:
    BEALLS_V2_EMAIL_POSITIONS["E-mail_3"].x +
    BEALLS_V2_EMAIL_SLOT_SIZE.width -
    BEALLS_V2_EMAIL_POSITIONS["E-mail_bottom"].x,
  height: BEALLS_V2_EMAIL_PANEL.height,
};

/** Email trio / artboard height — cols 3–10, meet fit. */
export const BEALLS_V2_EMAIL_PANEL_ASPECT =
  `${BEALLS_V2_EMAIL_PANEL_VIEWBOX.width} / ${BEALLS_V2_EMAIL_PANEL_VIEWBOX.height}` as const;
