import {
  BEALLS_V2_HOME_CENTRIC_SOCIAL_FRAME_ID,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_POSITIONS,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE,
  BEALLS_V2_HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX,
} from "@/lib/bealls/v2/homeCentricSocialPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric v2 social post on hover. */
export function wireBeallsV2HomeCentricSocialPostHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_FRAME_IDS,
    hitTargetSize: BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE,
    scaleCenter: BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN,
    scaleCenterPerCell: BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_HOME_CENTRIC_SOCIAL_FRAME_ID,
    externalHitPositions: BEALLS_V2_HOME_CENTRIC_SOCIAL_POST_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
  });
}
