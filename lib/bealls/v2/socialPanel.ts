/** BeallsSocial.svg — full 1440×784 artboard (777:19437). */
import {
  viewBoxFromArtboardGrid,
  type PanelViewBox,
} from "@/lib/bealls/v2/panelViewBox";

export const BEALLS_V2_SOCIAL_PANEL = {
  width: 1440,
  height: 784,
  background: "#f28888",
  svg: "/work/bealls/v2/social/bealls-social.svg?v=social-fit-2",
  poster: "/work/bealls/v2/panels/08-social.png",
  posterWidth: 1320,
  posterHeight: 704,
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-social")`. */
export const BEALLS_V2_SOCIAL_SCOPED_ID_PREFIX = "bealls-v2-social--";

export const BEALLS_V2_SOCIAL_POST_FRAME_IDS = [
  "Post_1",
  "Post_2",
  "Post_3",
  "Post_4",
  "Post_5",
  "Post_6",
  "Post_7",
  "Post_8",
] as const;

/** Grid slot per post in BeallsSocial.svg (local post coords — full card, not photo rect). */
export const BEALLS_V2_SOCIAL_POST_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 204.26,
  height: 300,
} as const;

/** Pop-in pivot from Post_* keyframes (translate center in local coords). */
export const BEALLS_V2_SOCIAL_POST_SCALE_ORIGIN = {
  cx: 100,
  cy: 150,
} as const;

/** Frame group containing all posts. */
export const BEALLS_V2_SOCIAL_FRAME_ID = "Frame_1171280555";

/** Post group translate within the Frame group. */
export const BEALLS_V2_SOCIAL_POST_POSITIONS: Record<
  (typeof BEALLS_V2_SOCIAL_POST_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Post_1: { x: 0, y: 0 },
  Post_2: { x: 216, y: 0 },
  Post_3: { x: 432, y: 0 },
  Post_4: { x: 648, y: 0 },
  Post_5: { x: 0, y: 316 },
  Post_6: { x: 216, y: 316 },
  Post_7: { x: 432, y: 316 },
  Post_8: { x: 648, y: 316 },
};

/** Seek post content replay after pop-in (~32% of 3s timeline). */
export const BEALLS_V2_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_SOCIAL_POST_FRAME_IDS)[number],
  number
> = {
  Post_1: 959,
  Post_2: 1152,
  Post_3: 1306,
  Post_4: 851,
  Post_5: 959,
  Post_6: 1141,
  Post_7: 1301,
  Post_8: 851,
};

/** Post grid origin on the 1440×784 artboard (Frame_1171280555). */
export const BEALLS_V2_SOCIAL_GRID_ORIGIN = { x: 296, y: 100 } as const;

const BEALLS_V2_SOCIAL_GRID_BAND_Y =
  (BEALLS_V2_SOCIAL_PANEL.height - BEALLS_V2_SOCIAL_PANEL.posterHeight) / 2;

/** Horizontal: tight to eight-up grid. Vertical: full 704px panel band (no crop). */
export const BEALLS_V2_SOCIAL_PANEL_VIEWBOX: PanelViewBox = {
  ...viewBoxFromArtboardGrid({
    origin: BEALLS_V2_SOCIAL_GRID_ORIGIN,
    cell: BEALLS_V2_SOCIAL_POST_SLOT_SIZE,
    positions: Object.values(BEALLS_V2_SOCIAL_POST_POSITIONS),
  }),
  y: BEALLS_V2_SOCIAL_GRID_BAND_Y,
  height: BEALLS_V2_SOCIAL_PANEL.posterHeight,
};

/** Grid width / panel band height — cols 4–9, meet fit. */
export const BEALLS_V2_SOCIAL_PANEL_ASPECT =
  `${BEALLS_V2_SOCIAL_PANEL_VIEWBOX.width} / ${BEALLS_V2_SOCIAL_PANEL_VIEWBOX.height}` as const;
