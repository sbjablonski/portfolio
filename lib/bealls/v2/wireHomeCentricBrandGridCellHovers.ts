import {
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS,
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX,
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS,
} from "@/lib/bealls/v2/homeCentricBrandGridPanel";
import { BEALLS_V2_HOME_CENTRIC_BRAND_GRID_EXPORT_SCALE } from "@/lib/bealls/v2/panelViewBox";
import { brandGridCellClipRadius } from "@/lib/motion/panelRadius";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each v2 Home Centric brand grid cell on hover. */
export function wireBeallsV2HomeCentricBrandGridCellHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_HOME_CENTRIC_BRAND_GRID_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_FRAME_IDS,
    unclippedFrameIds: BEALLS_V2_HOME_CENTRIC_BRAND_GRID_UNCLIPPED_FRAME_IDS,
    cellClipSize: BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
    clipAllCells: true,
    cellClipRadius: brandGridCellClipRadius(
      BEALLS_V2_HOME_CENTRIC_BRAND_GRID_EXPORT_SCALE,
    ),
  });
}
