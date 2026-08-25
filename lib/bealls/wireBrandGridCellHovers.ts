import {
  BRAND_GRID_CELL_FRAME_IDS,
  BRAND_GRID_CELL_SIZE,
  BRAND_GRID_SCOPED_ID_PREFIX,
  BRAND_GRID_UNCLIPPED_FRAME_IDS,
} from "@/lib/bealls/brandGridPanel";
import { PANEL_CORNER_RADIUS_PX } from "@/lib/motion/panelRadius";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each brand grid cell on hover. */
export function wireBrandGridCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BRAND_GRID_SCOPED_ID_PREFIX,
    cellFrameIds: BRAND_GRID_CELL_FRAME_IDS,
    unclippedFrameIds: BRAND_GRID_UNCLIPPED_FRAME_IDS,
    cellClipSize: BRAND_GRID_CELL_SIZE,
    clipAllCells: true,
    cellClipRadius: PANEL_CORNER_RADIUS_PX,
  });
}
