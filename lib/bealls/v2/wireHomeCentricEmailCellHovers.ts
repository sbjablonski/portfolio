import {
  BEALLS_V2_HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS,
  BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS,
  BEALLS_V2_HOME_CENTRIC_EMAIL_HIT_LAYER_ID,
  BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS,
  BEALLS_V2_HOME_CENTRIC_EMAIL_SCALE_ORIGIN,
  BEALLS_V2_HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX,
  BEALLS_V2_HOME_CENTRIC_EMAIL_SLOT_SIZE,
} from "@/lib/bealls/v2/homeCentricEmailPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric v2 email mockup on hover. */
export function wireBeallsV2HomeCentricEmailCellHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_HOME_CENTRIC_EMAIL_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_HOME_CENTRIC_EMAIL_FRAME_IDS,
    hitTargetSizePerCell: BEALLS_V2_HOME_CENTRIC_EMAIL_SLOT_SIZE,
    scaleCenterPerCell: BEALLS_V2_HOME_CENTRIC_EMAIL_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_HOME_CENTRIC_EMAIL_HIT_LAYER_ID,
    externalHitPositions: BEALLS_V2_HOME_CENTRIC_EMAIL_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: BEALLS_V2_HOME_CENTRIC_EMAIL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
