import {
  BEALLS_V2_SOCIAL_FRAME_ID,
  BEALLS_V2_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
  BEALLS_V2_SOCIAL_POST_FRAME_IDS,
  BEALLS_V2_SOCIAL_POST_POSITIONS,
  BEALLS_V2_SOCIAL_POST_SCALE_ORIGIN,
  BEALLS_V2_SOCIAL_POST_SLOT_SIZE,
  BEALLS_V2_SOCIAL_SCOPED_ID_PREFIX,
} from "@/lib/bealls/v2/socialPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each v2 social post on hover. */
export function wireBeallsV2SocialPostHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_SOCIAL_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_SOCIAL_POST_FRAME_IDS,
    hitTargetSize: BEALLS_V2_SOCIAL_POST_SLOT_SIZE,
    scaleCenter: BEALLS_V2_SOCIAL_POST_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_SOCIAL_FRAME_ID,
    externalHitPositions: BEALLS_V2_SOCIAL_POST_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: BEALLS_V2_SOCIAL_POST_CONTENT_REPLAY_SEEK_MS,
  });
}
