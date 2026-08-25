/**
 * Figma Home Centric Applications Social (782:50588) — 1440×784.
 * Motion from HCSocialMockups.svg, scaled into the v2 artboard.
 *
 * Re-maps the 4-up export onto the Bealls social artboard grid (204.26-wide
 * cells, 216 pitch, same 852.26×704 viewBox) so cols 4–9 spacing matches.
 * `sanitize` rewrites the outer scale + post translates.
 */
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";
import {
  BEALLS_V2_SOCIAL_GRID_ORIGIN,
  BEALLS_V2_SOCIAL_PANEL_ASPECT,
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX,
  BEALLS_V2_SOCIAL_POST_POSITIONS,
  BEALLS_V2_SOCIAL_POST_SLOT_SIZE,
} from "@/lib/bealls/v2/socialPanel";

export const BEALLS_V2_HOME_CENTRIC_SOCIAL_PANEL = {
  width: 1440,
  height: 784,
  background: "#78bd43",
  svg: "/work/bealls/v2/social/home-centric-social.svg?v=social-fit-3",
  poster: "/work/bealls/v2/panels/24-hc-social.png",
  posterWidth: 1440,
  posterHeight: 704,
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-hc-social")`. */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX =
  "bealls-v2-hc-social--";

export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS = [
  "Post_1",
  "Post_2",
  "Post_3",
  "Post_4",
] as const;

/**
 * Grid slot per post in HCSocialMockups.svg local coords (pre-scale).
 * Matches the white card path — used for hover hits and Bealls remapping.
 */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 214.898,
  height: 333.701,
} as const;

/** Pop-in pivot from Post_* keyframes (translate center in local coords). */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 125.809,
  cy: 183.084,
} as const;

/** Root group containing all posts. */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_FRAME_ID =
  "Home_Centric_-_Social_Animation";

/**
 * As-exported post translates (pre-scale). Used only to rewrite SVG markup;
 * layout uses {@link BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_POSITIONS}.
 */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SOURCE_POSITIONS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 142, y: 167.477 },
  Post_2: { x: 377.271, y: 167.477 },
  Post_3: { x: 634.833, y: 167.477 },
  Post_4: { x: 892.396, y: 167.477 },
};

/** Export outer group — replaced in sanitize with the Bealls-aligned transform. */
const BEALLS_V2_HOME_CENTRIC_SOCIAL_GRID_OUTER_SOURCE =
  'transform="translate(-10.4457 -6.0180) scale(1.13564669)"';

/**
 * Scale local cards to Bealls’ 204.26 artboard cell width, then place on
 * Bealls’ 216 pitch (single row of four).
 */
const HOME_CENTRIC_SOCIAL_TARGET_SCALE =
  BEALLS_V2_SOCIAL_POST_SLOT_SIZE.width /
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE.width;

const HOME_CENTRIC_SOCIAL_CELL_HEIGHT_ART =
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE.height *
  HOME_CENTRIC_SOCIAL_TARGET_SCALE;

const HOME_CENTRIC_SOCIAL_PITCH_H_ART = BEALLS_V2_SOCIAL_POST_POSITIONS.Post_2.x;

const HOME_CENTRIC_SOCIAL_ORIGIN_X_ART = BEALLS_V2_SOCIAL_GRID_ORIGIN.x;
const HOME_CENTRIC_SOCIAL_ORIGIN_Y_ART =
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX.y +
  (BEALLS_V2_SOCIAL_PANEL_VIEWBOX.height - HOME_CENTRIC_SOCIAL_CELL_HEIGHT_ART) /
    2;

/** Local post translates inside the remapped outer scale group. */
const HOME_CENTRIC_SOCIAL_PITCH_H =
  HOME_CENTRIC_SOCIAL_PITCH_H_ART / HOME_CENTRIC_SOCIAL_TARGET_SCALE;

/**
 * White-card path e-translation differs per post in the export — subtract so
 * visual left edges land on the Bealls pitch.
 */
const HOME_CENTRIC_SOCIAL_POST_VISUAL_OFFSET_X: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 0.000488281,
  Post_2: 22.5225,
  Post_3: 22.292,
  Post_4: 22.292,
};

export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_POSITIONS: Record<
  (typeof BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: {
    x: HOME_CENTRIC_SOCIAL_PITCH_H * 0 - HOME_CENTRIC_SOCIAL_POST_VISUAL_OFFSET_X.Post_1,
    y: 0,
  },
  Post_2: {
    x: HOME_CENTRIC_SOCIAL_PITCH_H * 1 - HOME_CENTRIC_SOCIAL_POST_VISUAL_OFFSET_X.Post_2,
    y: 0,
  },
  Post_3: {
    x: HOME_CENTRIC_SOCIAL_PITCH_H * 2 - HOME_CENTRIC_SOCIAL_POST_VISUAL_OFFSET_X.Post_3,
    y: 0,
  },
  Post_4: {
    x: HOME_CENTRIC_SOCIAL_PITCH_H * 3 - HOME_CENTRIC_SOCIAL_POST_VISUAL_OFFSET_X.Post_4,
    y: 0,
  },
};

const BEALLS_V2_HOME_CENTRIC_SOCIAL_GRID_OUTER_DISPLAY =
  `transform="translate(${HOME_CENTRIC_SOCIAL_ORIGIN_X_ART} ${HOME_CENTRIC_SOCIAL_ORIGIN_Y_ART}) scale(${HOME_CENTRIC_SOCIAL_TARGET_SCALE})"`;

/** Identical panel geometry to Bealls social — shared cols 4–9 stage. */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_PANEL_VIEWBOX: PanelViewBox =
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX;

export const BEALLS_V2_HOME_CENTRIC_SOCIAL_PANEL_ASPECT =
  BEALLS_V2_SOCIAL_PANEL_ASPECT;

/** Per-post scale pivot overrides from Figma keyframes. */
export const BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL: Record<
  string,
  { cx: number; cy: number }
> = {
  Post_1: { cx: 107.457, cy: 166.851 },
};

/** Rewrite outer scale + post translates/keyframes onto the Bealls grid. */
export function respaceBeallsV2HomeCentricSocialSvg(markup: string): string {
  let next = markup.replace(
    BEALLS_V2_HOME_CENTRIC_SOCIAL_GRID_OUTER_SOURCE,
    BEALLS_V2_HOME_CENTRIC_SOCIAL_GRID_OUTER_DISPLAY,
  );

  for (const id of BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS) {
    const dst = BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_POSITIONS[id];
    next = next.replace(
      new RegExp(
        `(<g\\b[^>]*\\bid="${id}"\\s+transform="translate\\()[^)]+(\\)")`,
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
