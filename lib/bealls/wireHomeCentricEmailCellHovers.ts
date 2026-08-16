import {
  HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS,
  HOME_CENTRIC_EMAIL_FRAME_IDS,
  HOME_CENTRIC_EMAIL_FRAME_POSITIONS,
  HOME_CENTRIC_EMAIL_HIT_LAYER_ID,
  HOME_CENTRIC_EMAIL_SCALE_ORIGIN,
  HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX,
  HOME_CENTRIC_EMAIL_SLOT_SIZE,
} from "@/lib/bealls/homeCentric/emailPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric email mockup on hover. */
export function wireHomeCentricEmailCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX,
    cellFrameIds: HOME_CENTRIC_EMAIL_FRAME_IDS,
    hitTargetSizePerCell: HOME_CENTRIC_EMAIL_SLOT_SIZE,
    scaleCenterPerCell: HOME_CENTRIC_EMAIL_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: HOME_CENTRIC_EMAIL_HIT_LAYER_ID,
    externalHitPositions: HOME_CENTRIC_EMAIL_FRAME_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
