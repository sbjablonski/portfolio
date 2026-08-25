/**
 * Figma Florida Applications Posters (782:40444) — 1440×784.
 * Motion from BFPosterMockups.svg, scaled into the v2 artboard.
 */
import {
  viewBoxFromScaledGrid,
  type PanelViewBox,
} from "@/lib/bealls/v2/panelViewBox";

export const BEALLS_V2_FLORIDA_POSTER_GRID_PANEL = {
  width: 1440,
  height: 784,
  background: "#005175",
  svg: "/work/bealls/v2/posters/florida-posters.svg?v=poster-fit-2",
  poster: "/work/bealls/v2/panels/16-florida-posters.png",
  posterWidth: 2880,
  posterHeight: 1568,
  /** Vertical band height — centered on the 784px artboard (matches Bealls posters). */
  panelBandHeight: 704,
  /** Longest keyframe duration in BFPosterMockups.svg. */
  animationDurationMs: 3000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-florida-posters")`. */
export const BEALLS_V2_FLORIDA_POSTER_SCOPED_ID_PREFIX =
  "bealls-v2-florida-posters--";

/** Four poster groups — left to right (BFPosterMockups ids). */
export const BEALLS_V2_FLORIDA_POSTER_FRAME_IDS = [
  "Mockup_Image_1",
  "Mockup_Image_2",
  "Mockup_Image_3",
  "Mockup_Image_4",
] as const;

/** Poster canvas in BFPosterMockups.svg local coords (pre-scale). */
export const BEALLS_V2_FLORIDA_POSTER_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 285.3,
  height: 285.3,
} as const;

/** Hover scale pivot — center of poster slot. */
export const BEALLS_V2_FLORIDA_POSTER_SCALE_ORIGIN = {
  cx: 142.65,
  cy: 142.65,
} as const;

/** Root group containing poster mockups. */
export const BEALLS_V2_FLORIDA_POSTER_HIT_LAYER_ID = "BF_Mockup_Frame";

/** Seek content replay after horizontal slide-in (~13.37% of 3s). */
export const BEALLS_V2_FLORIDA_POSTER_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_FLORIDA_POSTER_FRAME_IDS)[number],
  number
> = {
  Mockup_Image_1: 401,
  Mockup_Image_2: 401,
  Mockup_Image_3: 401,
  Mockup_Image_4: 401,
};

/** Poster group translate within the grid root (local coords). */
export const BEALLS_V2_FLORIDA_POSTER_POSITIONS: Record<
  (typeof BEALLS_V2_FLORIDA_POSTER_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Mockup_Image_1: { x: 39.625, y: 206.05 },
  Mockup_Image_2: { x: 339.189, y: 206.05 },
  Mockup_Image_3: { x: 638.755, y: 206.05 },
  Mockup_Image_4: { x: 943.075, y: 206.05 },
};

/** BFPosterMockups export group on the 1440×784 artboard. */
const BEALLS_V2_FLORIDA_POSTER_GRID_OUTER = {
  tx: 266.6667,
  ty: 142.6667,
  scale: 0.7150368,
} as const;

const BEALLS_V2_FLORIDA_POSTER_GRID_BAND_Y =
  (BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.height -
    BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.panelBandHeight) /
  2;

/** Horizontal: tight to four-up grid on artboard. Vertical: full 704px panel band. */
export const BEALLS_V2_FLORIDA_POSTER_GRID_VIEWBOX: PanelViewBox = {
  ...viewBoxFromScaledGrid({
    outer: BEALLS_V2_FLORIDA_POSTER_GRID_OUTER,
    cell: BEALLS_V2_FLORIDA_POSTER_SLOT_SIZE,
    positions: Object.values(BEALLS_V2_FLORIDA_POSTER_POSITIONS),
  }),
  y: BEALLS_V2_FLORIDA_POSTER_GRID_BAND_Y,
  height: BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.panelBandHeight,
};

/** Poster grid width / panel band height — matches viewBox aspect for cols 3–10 fill. */
export const BEALLS_V2_FLORIDA_POSTER_GRID_ASPECT =
  `${BEALLS_V2_FLORIDA_POSTER_GRID_VIEWBOX.width} / ${BEALLS_V2_FLORIDA_POSTER_GRID_VIEWBOX.height}` as const;
