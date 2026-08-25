/**
 * Figma Home Centric Applications Digital (782:53854) — 1440×784.
 * Motion from HCDigitalMockups.svg, scaled into the v2 artboard.
 *
 * Re-maps the 4-up export onto the Bealls social artboard grid (204.26-wide
 * cells, 216 pitch, same 852.26×704 viewBox) so cols 4–9 spacing matches.
 * `sanitize` rewrites the outer scale + frame translates.
 */
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";
import {
  BEALLS_V2_SOCIAL_GRID_ORIGIN,
  BEALLS_V2_SOCIAL_PANEL_ASPECT,
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX,
  BEALLS_V2_SOCIAL_POST_POSITIONS,
  BEALLS_V2_SOCIAL_POST_SLOT_SIZE,
} from "@/lib/bealls/v2/socialPanel";

export const BEALLS_V2_HOME_CENTRIC_DIGITAL_PANEL = {
  width: 1440,
  height: 784,
  background: "#2f6f25",
  svg: "/work/bealls/v2/digital/home-centric-digital.svg?v=digital-fit-1",
  poster: "/work/bealls/v2/panels/26-hc-digital.png",
  posterWidth: 2880,
  posterHeight: 1568,
  animationDurationMs: 2000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-hc-digital")`. */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX =
  "bealls-v2-hc-digital--";

/** Four kiosk frames — left to right (export order). */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS = [
  "HC_Mockup_Frame_3",
  "HC_Mockup_Frame_2",
  "HC_Mockup_Frame_4",
  "HC_Mockup_Frame_1",
] as const;

/** Kiosk canvas in HCDigitalMockups.svg local coords (pre-scale). */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 178.809,
  height: 357.619,
} as const;

/** Hover scale pivot — kiosk center in frame-local coords. */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_SCALE_ORIGIN = {
  cx: 89.4045,
  cy: 178.8095,
} as const;

/** Root group containing all kiosks. */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_HIT_LAYER_ID =
  "Home_Centric_-_Mockup_2";

/** Seek content replay after each kiosk’s horizontal wipe-in (2s timeline). */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS)[number],
  number
> = {
  HC_Mockup_Frame_3: 401,
  HC_Mockup_Frame_2: 446,
  HC_Mockup_Frame_4: 491,
  HC_Mockup_Frame_1: 536,
};

/** Export outer group — replaced in sanitize with the Bealls-aligned transform. */
const BEALLS_V2_HOME_CENTRIC_DIGITAL_GRID_OUTER_SOURCE =
  'transform="translate(-0.5673 -5.1669) scale(1.13564669)"';

/**
 * Scale local kiosks to Bealls’ 204.26 artboard cell width, then place on
 * Bealls’ 216 pitch (single row of four) within cols 4–9.
 */
const HOME_CENTRIC_DIGITAL_TARGET_SCALE =
  BEALLS_V2_SOCIAL_POST_SLOT_SIZE.width /
  BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE.width;

const HOME_CENTRIC_DIGITAL_CELL_HEIGHT_ART =
  BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE.height *
  HOME_CENTRIC_DIGITAL_TARGET_SCALE;

const HOME_CENTRIC_DIGITAL_PITCH_H_ART = BEALLS_V2_SOCIAL_POST_POSITIONS.Post_2.x;

const HOME_CENTRIC_DIGITAL_ORIGIN_X_ART = BEALLS_V2_SOCIAL_GRID_ORIGIN.x;
const HOME_CENTRIC_DIGITAL_ORIGIN_Y_ART =
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX.y +
  (BEALLS_V2_SOCIAL_PANEL_VIEWBOX.height - HOME_CENTRIC_DIGITAL_CELL_HEIGHT_ART) /
    2;

const HOME_CENTRIC_DIGITAL_PITCH_H =
  HOME_CENTRIC_DIGITAL_PITCH_H_ART / HOME_CENTRIC_DIGITAL_TARGET_SCALE;

export const BEALLS_V2_HOME_CENTRIC_DIGITAL_POSITIONS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  HC_Mockup_Frame_3: { x: 0, y: 0 },
  HC_Mockup_Frame_2: { x: HOME_CENTRIC_DIGITAL_PITCH_H, y: 0 },
  HC_Mockup_Frame_4: { x: HOME_CENTRIC_DIGITAL_PITCH_H * 2, y: 0 },
  HC_Mockup_Frame_1: { x: HOME_CENTRIC_DIGITAL_PITCH_H * 3, y: 0 },
};

const BEALLS_V2_HOME_CENTRIC_DIGITAL_GRID_OUTER_DISPLAY =
  `transform="translate(${HOME_CENTRIC_DIGITAL_ORIGIN_X_ART} ${HOME_CENTRIC_DIGITAL_ORIGIN_Y_ART}) scale(${HOME_CENTRIC_DIGITAL_TARGET_SCALE})"`;

/** Identical panel geometry to Bealls social — shared cols 4–9 stage. */
export const BEALLS_V2_HOME_CENTRIC_DIGITAL_PANEL_VIEWBOX: PanelViewBox =
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX;

export const BEALLS_V2_HOME_CENTRIC_DIGITAL_PANEL_ASPECT =
  BEALLS_V2_SOCIAL_PANEL_ASPECT;

/** Rewrite outer scale + frame translates/keyframes onto the Bealls grid. */
export function respaceBeallsV2HomeCentricDigitalSvg(markup: string): string {
  let next = markup.replace(
    BEALLS_V2_HOME_CENTRIC_DIGITAL_GRID_OUTER_SOURCE,
    BEALLS_V2_HOME_CENTRIC_DIGITAL_GRID_OUTER_DISPLAY,
  );

  for (const id of BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS) {
    const dst = BEALLS_V2_HOME_CENTRIC_DIGITAL_POSITIONS[id];
    next = next.replace(
      new RegExp(
        `(<g\\b[^>]*\\bid="${id}"[^>]*\\btransform="translate\\()[^)]+(\\)")`,
      ),
      `$1${dst.x} ${dst.y}$2`,
    );
    next = next.replace(
      new RegExp(
        `@keyframes\\s+kf_${id}_transform_0\\s*\\{[\\s\\S]*?\\n\\}`,
      ),
      (block) =>
        block
          .replace(/translateX\([^)]+\)/g, `translateX(${dst.x}px)`)
          .replace(/translateY\([^)]+\)/g, `translateY(${dst.y}px)`),
    );
  }
  return next;
}
