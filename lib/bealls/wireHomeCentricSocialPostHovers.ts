import {
  HOME_CENTRIC_SOCIAL_FRAME_ID,
  HOME_CENTRIC_SOCIAL_POST_FRAME_IDS,
  HOME_CENTRIC_SOCIAL_POST_POSITIONS,
  HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN,
  HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
  HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE,
  HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX,
} from "@/lib/bealls/homeCentric/socialPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric social post on hover. */
export function wireHomeCentricSocialPostHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: HOME_CENTRIC_SOCIAL_SCOPED_ID_PREFIX,
    cellFrameIds: HOME_CENTRIC_SOCIAL_POST_FRAME_IDS,
    hitTargetSize: HOME_CENTRIC_SOCIAL_POST_SLOT_SIZE,
    scaleCenter: HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN,
    scaleCenterPerCell: HOME_CENTRIC_SOCIAL_POST_SCALE_ORIGIN_PER_CELL,
    useStableHitTarget: true,
    hitLayerFrameId: HOME_CENTRIC_SOCIAL_FRAME_ID,
    externalHitPositions: HOME_CENTRIC_SOCIAL_POST_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
  });
}
