import {
  FLORIDA_SOCIAL_FRAME_ID,
  FLORIDA_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
  FLORIDA_SOCIAL_POST_FRAME_IDS,
  FLORIDA_SOCIAL_POST_POSITIONS,
  FLORIDA_SOCIAL_POST_SCALE_ORIGIN,
  FLORIDA_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
  FLORIDA_SOCIAL_POST_SHADOW_IDS,
  FLORIDA_SOCIAL_POST_SLOT_SIZE,
  FLORIDA_SOCIAL_SCOPED_ID_PREFIX,
} from "@/lib/bealls/florida/socialPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Florida social post on hover. */
export function wireFloridaSocialPostHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: FLORIDA_SOCIAL_SCOPED_ID_PREFIX,
    cellFrameIds: FLORIDA_SOCIAL_POST_FRAME_IDS,
    hitTargetSize: FLORIDA_SOCIAL_POST_SLOT_SIZE,
    scaleCenter: FLORIDA_SOCIAL_POST_SCALE_ORIGIN,
    scaleCenterPerCell: FLORIDA_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
    useStableHitTarget: true,
    hitLayerFrameId: FLORIDA_SOCIAL_FRAME_ID,
    externalHitPositions: FLORIDA_SOCIAL_POST_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: FLORIDA_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
    scaleExcludeIdsPerCell: FLORIDA_SOCIAL_POST_SHADOW_IDS,
  });
}
