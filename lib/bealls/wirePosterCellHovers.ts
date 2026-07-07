import {
  POSTER_GRID_CONTENT_REPLAY_SEEK_MS,
  POSTER_GRID_FRAME_IDS,
  POSTER_GRID_HIT_LAYER_ID,
  POSTER_GRID_POSITIONS,
  POSTER_GRID_SCALE_ORIGIN,
  POSTER_GRID_SCOPED_ID_PREFIX,
  POSTER_GRID_SHADOW_GROUP_IDS,
  POSTER_GRID_SLOT_SIZE,
} from "@/lib/bealls/posterGridPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each poster on hover. */
export function wirePosterCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: POSTER_GRID_SCOPED_ID_PREFIX,
    cellFrameIds: POSTER_GRID_FRAME_IDS,
    hitTargetSize: POSTER_GRID_SLOT_SIZE,
    scaleCenter: POSTER_GRID_SCALE_ORIGIN,
    cellClipSize: POSTER_GRID_SLOT_SIZE,
    clipAllCells: true,
    useStableHitTarget: true,
    hitLayerFrameId: POSTER_GRID_HIT_LAYER_ID,
    externalHitPositions: POSTER_GRID_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: POSTER_GRID_CONTENT_REPLAY_SEEK_MS,
    externalHideOnHoverIdsPerCell: POSTER_GRID_SHADOW_GROUP_IDS,
    scaleOuterWrapper: true,
  });
}
