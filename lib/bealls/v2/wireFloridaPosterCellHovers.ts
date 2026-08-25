import {
  BEALLS_V2_FLORIDA_POSTER_CONTENT_REPLAY_SEEK_MS,
  BEALLS_V2_FLORIDA_POSTER_FRAME_IDS,
  BEALLS_V2_FLORIDA_POSTER_HIT_LAYER_ID,
  BEALLS_V2_FLORIDA_POSTER_POSITIONS,
  BEALLS_V2_FLORIDA_POSTER_SCALE_ORIGIN,
  BEALLS_V2_FLORIDA_POSTER_SCOPED_ID_PREFIX,
  BEALLS_V2_FLORIDA_POSTER_SLOT_SIZE,
} from "@/lib/bealls/v2/floridaPosterGridPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Florida v2 poster on hover. */
export function wireBeallsV2FloridaPosterCellHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_FLORIDA_POSTER_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_FLORIDA_POSTER_FRAME_IDS,
    hitTargetSize: BEALLS_V2_FLORIDA_POSTER_SLOT_SIZE,
    scaleCenter: BEALLS_V2_FLORIDA_POSTER_SCALE_ORIGIN,
    cellClipSize: BEALLS_V2_FLORIDA_POSTER_SLOT_SIZE,
    clipAllCells: true,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_FLORIDA_POSTER_HIT_LAYER_ID,
    externalHitPositions: BEALLS_V2_FLORIDA_POSTER_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: BEALLS_V2_FLORIDA_POSTER_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
