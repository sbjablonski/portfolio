import { BEALLS_V2_SLOTS } from "@/lib/bealls/v2/layout";

/** SVG viewBox rect — `{ x, y, width, height }`. */
export type PanelViewBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export function formatPanelViewBox(box: PanelViewBox): string {
  return `${box.x} ${box.y} ${box.width} ${box.height}`;
}

type ScaledGridLayout = {
  outer: { tx: number; ty: number; scale: number };
  cell: { width: number; height: number };
  positions: readonly { x: number; y: number }[];
};

/** Grid inside a scaled `<g>` (Bealls / Florida KOP SVG exports). */
export function viewBoxFromScaledGrid(layout: ScaledGridLayout): PanelViewBox {
  const { outer, cell, positions } = layout;
  const s = outer.scale;
  const cellW = cell.width * s;
  const cellH = cell.height * s;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const p of positions) {
    const x0 = outer.tx + p.x * s;
    const y0 = outer.ty + p.y * s;
    minX = Math.min(minX, x0);
    minY = Math.min(minY, y0);
    maxX = Math.max(maxX, x0 + cellW);
    maxY = Math.max(maxY, y0 + cellH);
  }

  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

type ArtboardGridLayout = {
  origin: { x: number; y: number };
  cell: { width: number; height: number };
  positions: readonly { x: number; y: number }[];
};

/** Grid positioned on a 1440×784 composed artboard. */
export function viewBoxFromArtboardGrid(
  layout: ArtboardGridLayout,
): PanelViewBox {
  const { origin, cell, positions } = layout;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const p of positions) {
    const x0 = origin.x + p.x;
    const y0 = origin.y + p.y;
    minX = Math.min(minX, x0);
    minY = Math.min(minY, y0);
    maxX = Math.max(maxX, x0 + cell.width);
    maxY = Math.max(maxY, y0 + cell.height);
  }

  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

/** Bealls KOP — frame `<g transform>` values inside the scaled export group. */
const BEALLS_KOP_GRID_LAYOUT: ScaledGridLayout = {
  outer: { tx: 18.4199, ty: 0, scale: 0.66022099 },
  cell: { width: 409, height: 216 },
  positions: [
    { x: 0, y: 18 },
    { x: 429, y: 18 },
    { x: 858, y: 18 },
    { x: 0, y: 254 },
    { x: 429, y: 254 },
    { x: 858, y: 254 },
    { x: 0, y: 490 },
    { x: 429, y: 490 },
    { x: 858, y: 490 },
  ],
};

/** Florida KOP — BFBrandGrid export group. */
const FLORIDA_KOP_GRID_LAYOUT: ScaledGridLayout = {
  outer: { tx: 0, ty: 1.8896, scale: 0.68927445 },
  cell: { width: 409, height: 216 },
  positions: [
    { x: 0, y: 0 },
    { x: 429, y: 0 },
    { x: 858, y: 0 },
    { x: 0, y: 236 },
    { x: 429, y: 236 },
    { x: 858, y: 236 },
    { x: 1, y: 472 },
    { x: 430, y: 472 },
    { x: 859, y: 472 },
  ],
};

/** Home Centric KOP — HCBrandGrid export group (same 1268×688 canvas as Florida). */
const HOME_CENTRIC_KOP_GRID_LAYOUT: ScaledGridLayout = {
  outer: { tx: 0, ty: 1.8896, scale: 0.68927445 },
  cell: { width: 409, height: 216 },
  positions: [
    { x: 0, y: 0 },
    { x: 429, y: 0 },
    { x: 858, y: 0 },
    { x: 0, y: 236 },
    { x: 429, y: 236 },
    { x: 858, y: 236 },
    { x: 0, y: 472 },
    { x: 429, y: 472 },
    { x: 858, y: 472 },
  ],
};

/** Outer export scale — clip rx lives in pre-scale cell space. */
export const BEALLS_V2_BRAND_GRID_EXPORT_SCALE =
  BEALLS_KOP_GRID_LAYOUT.outer.scale;
export const BEALLS_V2_FLORIDA_BRAND_GRID_EXPORT_SCALE =
  FLORIDA_KOP_GRID_LAYOUT.outer.scale;
export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_EXPORT_SCALE =
  HOME_CENTRIC_KOP_GRID_LAYOUT.outer.scale;

export const BEALLS_V2_BRAND_GRID_VIEWBOX = viewBoxFromScaledGrid(
  BEALLS_KOP_GRID_LAYOUT,
);

export const BEALLS_V2_FLORIDA_BRAND_GRID_VIEWBOX = viewBoxFromScaledGrid(
  FLORIDA_KOP_GRID_LAYOUT,
);

export const BEALLS_V2_HOME_CENTRIC_BRAND_GRID_VIEWBOX = viewBoxFromScaledGrid(
  HOME_CENTRIC_KOP_GRID_LAYOUT,
);

/** Cols 3–10 band on the 1440×784 artboard (fallback for non-grid panels). */
export const BEALLS_V2_PANEL_CONTENT_BAND_VIEWBOX: PanelViewBox = {
  x: BEALLS_V2_SLOTS.contentInsetX,
  y: BEALLS_V2_SLOTS.kopBandY,
  width: BEALLS_V2_SLOTS.contentWidth,
  height: BEALLS_V2_SLOTS.kopGridHeight,
};
