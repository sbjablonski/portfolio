/** BeallsPosters.svg — full 1440×784 artboard (780:24984). */
import { viewBoxFromArtboardGrid } from "@/lib/bealls/v2/panelViewBox";
import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";

export const BEALLS_V2_POSTER_GRID_PANEL = {
  width: 1440,
  height: 784,
  background: "#faf6e9",
  svg: "/work/bealls/v2/posters/bealls-posters.svg?v=poster-fit-2",
  poster: "/work/bealls/v2/panels/10-posters.png",
  posterWidth: 1320,
  posterHeight: 704,
  /** Longest keyframe duration in BeallsPosters.svg. */
  animationDurationMs: 2000,
} as const;

/** Scoped id prefix from `scopeSvgIds(..., "bealls-v2-posters")`. */
export const BEALLS_V2_POSTER_SCOPED_ID_PREFIX = "bealls-v2-posters--";

/** Eight poster groups — row-major from top-left. */
export const BEALLS_V2_POSTER_FRAME_IDS = [
  "Poster_1",
  "Poster_2",
  "Poster_3",
  "Poster_4",
  "Poster_5",
  "Poster_6",
  "Poster_7",
  "Poster_8",
] as const;

/** Poster canvas in BeallsPosters.svg local coords. */
export const BEALLS_V2_POSTER_SLOT_SIZE = {
  x: 0,
  y: 0,
  width: 206.654,
  height: 206.654,
} as const;

/** Hover scale pivot — center of poster slot. */
export const BEALLS_V2_POSTER_SCALE_ORIGIN = {
  cx: 103.327,
  cy: 103.327,
} as const;

/** Group containing the eight posters (hit layer). */
export const BEALLS_V2_POSTER_HIT_LAYER_ID = "Posters";

/** Poster group translate within the Posters group. */
export const BEALLS_V2_POSTER_POSITIONS: Record<
  (typeof BEALLS_V2_POSTER_FRAME_IDS)[number],
  { x: number; y: number }
> = {
  Poster_1: { x: 0, y: 0 },
  Poster_2: { x: 222, y: 0 },
  Poster_3: { x: 444, y: 0 },
  Poster_4: { x: 666, y: 0 },
  Poster_5: { x: 0, y: 226 },
  Poster_6: { x: 222, y: 226 },
  Poster_7: { x: 444, y: 226 },
  Poster_8: { x: 666, y: 226 },
};

/** Seek content replay after horizontal slide-in (~20.1% of 2s). */
export const BEALLS_V2_POSTER_CONTENT_REPLAY_SEEK_MS: Record<
  (typeof BEALLS_V2_POSTER_FRAME_IDS)[number],
  number
> = {
  Poster_1: 402,
  Poster_2: 402,
  Poster_3: 402,
  Poster_4: 402,
  Poster_5: 402,
  Poster_6: 402,
  Poster_7: 402,
  Poster_8: 402,
};

/** Posters group origin on the 1440×784 artboard. */
const BEALLS_V2_POSTER_GRID_ORIGIN = { x: 283.599, y: 176 } as const;

const BEALLS_V2_POSTER_GRID_BAND_Y =
  (BEALLS_V2_POSTER_GRID_PANEL.height - BEALLS_V2_POSTER_GRID_PANEL.posterHeight) / 2;

/** Horizontal: tight to eight-up grid. Vertical: full 704px panel band (no crop). */
export const BEALLS_V2_POSTER_GRID_VIEWBOX: PanelViewBox = {
  ...viewBoxFromArtboardGrid({
    origin: BEALLS_V2_POSTER_GRID_ORIGIN,
    cell: BEALLS_V2_POSTER_SLOT_SIZE,
    positions: Object.values(BEALLS_V2_POSTER_POSITIONS),
  }),
  y: BEALLS_V2_POSTER_GRID_BAND_Y,
  height: BEALLS_V2_POSTER_GRID_PANEL.posterHeight,
};

/** Poster grid width / panel band height — matches viewBox aspect for cols 3–10 fill. */
export const BEALLS_V2_POSTER_GRID_ASPECT = `${BEALLS_V2_POSTER_GRID_VIEWBOX.width} / ${BEALLS_V2_POSTER_GRID_VIEWBOX.height}` as const;

/** Drop-shadow strip under each poster — unscaled and hidden for hover. */
export const BEALLS_V2_POSTER_SHADOW_IDS: Record<
  (typeof BEALLS_V2_POSTER_FRAME_IDS)[number],
  readonly [string]
> = {
  Poster_1: ["Poster_Shadow"],
  Poster_2: ["Poster_Shadow_2"],
  Poster_3: ["Poster_Shadow_3"],
  Poster_4: ["Poster_Shadow_4"],
  Poster_5: ["Poster_Shadow_5"],
  Poster_6: ["Poster_Shadow_6"],
  Poster_7: ["Poster_Shadow_7"],
  Poster_8: ["Poster_Shadow_8"],
};
