import { BEALLS_V2_HOME_CENTRIC_EMAIL_LAYOUT } from "@/lib/bealls/v2/sanitizeHomeCentricEmailSvg";
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";

/** HCEmailMockups.svg remapped to Figma 782:55555 (1440×784). */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL = {
  width: BEALLS_V2_HOME_CENTRIC_EMAIL_LAYOUT.artboard.width,
  height: BEALLS_V2_HOME_CENTRIC_EMAIL_LAYOUT.artboard.height,
  background: "#1d2e10",
  svg: "/work/bealls/v2/email/home-centric-email.svg?v=email-fit-1",
  poster: "/work/bealls/v2/panels/28-hc-email.png",
  posterWidth: 2880,
  posterHeight: 1568,
  animationDurationMs: 5000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-hc-email")`. */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX =
  "bealls-v2-hc-email--";

/** Three email mockups — left / center / right. */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS = [
  "HomeCentric_E-mail_bottom",
  "HomeCentric_E-mail_2",
  "HomeCentric_E-mail_top",
] as const;

/** Root group containing all email mockups. */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_HIT_LAYER_ID =
  "Home_Centric_-_Email_Mockups";

const S = BEALLS_V2_HOME_CENTRIC_EMAIL_LAYOUT.scale;

/** Email group translate within the artboard (Bealls-aligned columns). */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  "HomeCentric_E-mail_bottom": { x: 283, y: 82 },
  "HomeCentric_E-mail_2": {
    x: 617,
    y: 82 + S * (-38.082 - 65.918),
  },
  "HomeCentric_E-mail_top": {
    x: 951,
    y: 82 + S * (-0.0820312 - 65.918),
  },
};

/** Hit target in artboard space after placement scale (per-column visible slice). */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_SLOT_SIZE: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { width: number; height: number; x?: number; y?: number }
> = {
  "HomeCentric_E-mail_bottom": {
    x: 0,
    y: 0,
    width: 238.015 * S,
    height: 634.082 * S,
  },
  "HomeCentric_E-mail_2": {
    x: 0,
    y: 38.082 * S,
    width: 239 * S,
    height: 700 * S,
  },
  "HomeCentric_E-mail_top": {
    x: 0,
    y: 0,
    width: 238 * S,
    height: 467 * S,
  },
};

/** Hover scale pivot in artboard space relative to slot origin. */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_SCALE_ORIGIN: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  { cx: number; cy: number }
> = {
  "HomeCentric_E-mail_bottom": { cx: 119.0075 * S, cy: 351 * S },
  "HomeCentric_E-mail_2": { cx: 119.5 * S, cy: 388 * S },
  "HomeCentric_E-mail_top": { cx: 119 * S, cy: 233.5 * S },
};

/** Seek content replay after horizontal scale-in (12.04% of 5s). */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS)[number],
  number
> = {
  "HomeCentric_E-mail_bottom": 602,
  "HomeCentric_E-mail_2": 602,
  "HomeCentric_E-mail_top": 602,
};

/**
 * Tight to the three email columns horizontally; full 784 artboard height
 * so tall emails stay clipped like Figma (782:55555).
 */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX: PanelViewBox = {
  x: BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS["HomeCentric_E-mail_bottom"].x,
  y: 0,
  width:
    BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS["HomeCentric_E-mail_top"].x +
    BEALLS_V2_HOME_CENTRIC_EMAIL_SLOT_SIZE["HomeCentric_E-mail_top"].width -
    BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS["HomeCentric_E-mail_bottom"].x,
  height: BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.height,
};

/** Email trio / artboard height — cols 3–10, meet fit. */
export const BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_ASPECT =
  `${BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX.width} / ${BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX.height}` as const;
