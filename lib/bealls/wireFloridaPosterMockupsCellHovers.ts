import {
  FLORIDA_POSTER_MOCKUPS_CONTENT_REPLAY_SEEK_MS,
  FLORIDA_POSTER_MOCKUPS_FRAME_IDS,
  FLORIDA_POSTER_MOCKUPS_HIT_LAYER_ID,
  FLORIDA_POSTER_MOCKUPS_POSITIONS,
  FLORIDA_POSTER_MOCKUPS_SCALE_ORIGIN,
  FLORIDA_POSTER_MOCKUPS_SCOPED_ID_PREFIX,
  FLORIDA_POSTER_MOCKUPS_SLOT_SIZE,
} from "@/lib/bealls/florida/posterMockupsPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Florida poster mockup on hover. */
export function wireFloridaPosterMockupsCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: FLORIDA_POSTER_MOCKUPS_SCOPED_ID_PREFIX,
    cellFrameIds: FLORIDA_POSTER_MOCKUPS_FRAME_IDS,
    hitTargetSize: FLORIDA_POSTER_MOCKUPS_SLOT_SIZE,
    scaleCenter: FLORIDA_POSTER_MOCKUPS_SCALE_ORIGIN,
    cellClipSize: FLORIDA_POSTER_MOCKUPS_SLOT_SIZE,
    clipAllCells: true,
    useStableHitTarget: true,
    hitLayerFrameId: FLORIDA_POSTER_MOCKUPS_HIT_LAYER_ID,
    externalHitPositions: FLORIDA_POSTER_MOCKUPS_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: FLORIDA_POSTER_MOCKUPS_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
