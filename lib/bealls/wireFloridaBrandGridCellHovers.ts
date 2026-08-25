import {
  FLORIDA_BRAND_GRID_CELL_FRAME_IDS,
  FLORIDA_BRAND_GRID_CELL_SIZE,
  FLORIDA_BRAND_GRID_SCOPED_ID_PREFIX,
  FLORIDA_BRAND_GRID_UNCLIPPED_FRAME_IDS,
} from "@/lib/bealls/florida/brandGridPanel";
import { PANEL_CORNER_RADIUS_PX } from "@/lib/motion/panelRadius";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Florida brand grid cell on hover. */
export function wireFloridaBrandGridCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: FLORIDA_BRAND_GRID_SCOPED_ID_PREFIX,
    cellFrameIds: FLORIDA_BRAND_GRID_CELL_FRAME_IDS,
    unclippedFrameIds: FLORIDA_BRAND_GRID_UNCLIPPED_FRAME_IDS,
    cellClipSize: FLORIDA_BRAND_GRID_CELL_SIZE,
    clipAllCells: true,
    cellClipRadius: PANEL_CORNER_RADIUS_PX,
  });
}
