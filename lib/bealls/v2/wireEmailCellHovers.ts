import {
  BEALLS_V2_EMAIL_CONTENT_REPLAY_SEEK_MS,
  BEALLS_V2_EMAIL_FRAME_IDS,
  BEALLS_V2_EMAIL_HIT_LAYER_ID,
  BEALLS_V2_EMAIL_POSITIONS,
  BEALLS_V2_EMAIL_SCALE_ORIGIN,
  BEALLS_V2_EMAIL_SCOPED_ID_PREFIX,
  BEALLS_V2_EMAIL_SLOT_SIZE,
} from "@/lib/bealls/v2/emailPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each v2 email mockup on hover. */
export function wireBeallsV2EmailCellHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_EMAIL_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_EMAIL_FRAME_IDS,
    hitTargetSize: BEALLS_V2_EMAIL_SLOT_SIZE,
    scaleCenter: BEALLS_V2_EMAIL_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_EMAIL_HIT_LAYER_ID,
    externalHitPositions: BEALLS_V2_EMAIL_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: BEALLS_V2_EMAIL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
