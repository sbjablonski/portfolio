/**
 * Figma Florida Applications Social (782:40804) — 1440×784.
 * Motion from BFSocialMockups.svg (native artboard export).
 *
 * Re-maps post translates onto the Bealls social grid (204.26-wide cells,
 * 216/316 pitch, same 852.26×704 viewBox) so cols 4–9 spacing matches Bealls.
 */
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";
import {
  BEALLS_V2_SOCIAL_GRID_ORIGIN,
  BEALLS_V2_SOCIAL_PANEL_ASPECT,
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX,
  BEALLS_V2_SOCIAL_POST_POSITIONS,
} from "@/lib/bealls/v2/socialPanel";

export const BEALLS_V2_FLORIDA_SOCIAL_PANEL = {
  width: 1440,
  height: 784,
  background: "#1296d3",
  svg: "/work/bealls/v2/social/florida-social.svg?v=social-fit-9",
  poster: "/work/bealls/v2/panels/18-florida-social.png",
  posterWidth: 2880,
  posterHeight: 1568,
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-florida-social")`. */
export const BEALLS_V2_FLORIDA_SOCIAL_SCOPED_ID_PREFIX =
  "bealls-v2-florida-social--";

export const BEALLS_V2_FLORIDA_SOCIAL_POST_FRAME_IDS = [
  "Post_1",
  "Post_2",
  "Post_3",
  "Post_4",
  "Post_5",
  "Post_6",
  "Post_7",
  "Post_8",
] as const;

/** Grid slot per post — white card path is 200×300 in the export. */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 200,
  height: 300,
} as const;

/** Pop-in pivot from Post_* keyframes (local coords). */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 100.5,
  cy: 150.5,
} as const;

/** Root group containing all posts. */
export const BEALLS_V2_FLORIDA_SOCIAL_FRAME_ID =
  "Bealls_Florida_-_Social_Posts";

/** As-exported root translate — replaced in sanitize. */
const BEALLS_V2_FLORIDA_SOCIAL_GRID_OUTER_SOURCE =
  'id="Bealls_Florida_-_Social_Posts" transform="translate(286 83)"';

const BEALLS_V2_FLORIDA_SOCIAL_GRID_OUTER_DISPLAY = `id="Bealls_Florida_-_Social_Posts" transform="translate(${BEALLS_V2_SOCIAL_GRID_ORIGIN.x} ${BEALLS_V2_SOCIAL_GRID_ORIGIN.y})"`;

/**
 * As-exported post translates (pre-remap). Used only to rewrite markup;
 * layout uses {@link BEALLS_V2_FLORIDA_SOCIAL_POST_POSITIONS}.
 */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_SOURCE_POSITIONS: Record<
  (typeof BEALLS_V2_FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 0, y: 0 },
  Post_2: { x: 221, y: 0 },
  Post_3: { x: 442, y: 0 },
  Post_4: { x: 663, y: 0 },
  Post_5: { x: 0, y: 317 },
  Post_6: { x: 221, y: 317 },
  Post_7: { x: 442, y: 317 },
  Post_8: { x: 663, y: 317 },
};

/** Identical grid to Bealls social — 216 / 316 pitch. */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_POSITIONS: Record<
  (typeof BEALLS_V2_FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_1,
  Post_2: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_2,
  Post_3: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_3,
  Post_4: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_4,
  Post_5: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_5,
  Post_6: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_6,
  Post_7: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_7,
  Post_8: BEALLS_V2_SOCIAL_POST_POSITIONS.Post_8,
};

/** Identical panel geometry to Bealls social — shared cols 4–9 stage. */
export const BEALLS_V2_FLORIDA_SOCIAL_PANEL_VIEWBOX: PanelViewBox =
  BEALLS_V2_SOCIAL_PANEL_VIEWBOX;

export const BEALLS_V2_FLORIDA_SOCIAL_PANEL_ASPECT = BEALLS_V2_SOCIAL_PANEL_ASPECT;

/** Seek post content replay after pop-in (scale-complete % of 3s). */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_FLORIDA_SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 959,
  Post_2: 1152,
  Post_3: 1301,
  Post_4: 1463,
  Post_5: 959,
  Post_6: 1141,
  Post_7: 1301,
  Post_8: 1463,
};

/** Per-post scale pivot overrides from Figma keyframes. */
export const BEALLS_V2_FLORIDA_SOCIAL_POST_SCALE_ORIGIN_PER_CELL: Record<
  string,
  { cx: number; cy: number }
> = {
  Post_7: { cx: 101, cy: 150.5 },
  Post_8: { cx: 101, cy: 150.5 },
};

function postTranslateAttr(x: number, y: number) {
  if (x === 0 && y === 0) return "";
  if (y === 0) return ` transform="translate(${x})"`;
  return ` transform="translate(${x} ${y})"`;
}

/** Rewrite root + post translates onto the Bealls social grid. */
export function respaceBeallsV2FloridaSocialSvg(markup: string): string {
  let next = markup.replace(
    BEALLS_V2_FLORIDA_SOCIAL_GRID_OUTER_SOURCE,
    BEALLS_V2_FLORIDA_SOCIAL_GRID_OUTER_DISPLAY,
  );

  for (const id of BEALLS_V2_FLORIDA_SOCIAL_POST_FRAME_IDS) {
    const dst = BEALLS_V2_FLORIDA_SOCIAL_POST_POSITIONS[id];
    const attr = postTranslateAttr(dst.x, dst.y);
    next = next.replace(
      new RegExp(`<g\\b([^>]*\\bid="${id}")([^>]*)>`),
      (_match, before: string, after: string) => {
        const cleaned = `${before}${after}`.replace(/\s*transform="[^"]*"/, "");
        return `<g${cleaned}${attr}>`;
      },
    );
    // CSS animations override attribute transforms — keep keyframe X/Y on Bealls pitch.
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
