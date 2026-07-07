import {
  SOCIAL_FRAME_ID,
  SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
  SOCIAL_POST_FRAME_IDS,
  SOCIAL_POST_POSITIONS,
  SOCIAL_POST_SCALE_ORIGIN,
  SOCIAL_POST_SHADOW_IDS,
  SOCIAL_POST_SLOT_SIZE,
  SOCIAL_SCOPED_ID_PREFIX,
} from "@/lib/bealls/socialPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each social post on hover. */
export function wireSocialPostHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: SOCIAL_SCOPED_ID_PREFIX,
    cellFrameIds: SOCIAL_POST_FRAME_IDS,
    hitTargetSize: SOCIAL_POST_SLOT_SIZE,
    scaleCenter: SOCIAL_POST_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: SOCIAL_FRAME_ID,
    externalHitPositions: SOCIAL_POST_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
    scaleExcludeIdsPerCell: SOCIAL_POST_SHADOW_IDS,
  });
}
