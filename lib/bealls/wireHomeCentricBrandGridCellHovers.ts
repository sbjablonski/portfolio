import {
  HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS,
  HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
  HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX,
  HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS,
} from "@/lib/bealls/homeCentric/brandGridPanel";
import { PANEL_CORNER_RADIUS_PX } from "@/lib/motion/panelRadius";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric brand grid cell on hover. */
export function wireHomeCentricBrandGridCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX,
    cellFrameIds: HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS,
    unclippedFrameIds: HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS,
    cellClipSize: HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
    clipAllCells: true,
    cellClipRadius: PANEL_CORNER_RADIUS_PX,
  });
}
