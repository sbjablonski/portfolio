import {
  EMAIL_CONTENT_REPLAY_SEEK_MS,
  EMAIL_FRAME_IDS,
  EMAIL_HIT_LAYER_ID,
  EMAIL_POSITIONS,
  EMAIL_SCALE_ORIGIN,
  EMAIL_SCOPED_ID_PREFIX,
  EMAIL_SLOT_SIZE,
} from "@/lib/bealls/emailPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each email mockup on hover. */
export function wireEmailCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: EMAIL_SCOPED_ID_PREFIX,
    cellFrameIds: EMAIL_FRAME_IDS,
    hitTargetSizePerCell: EMAIL_SLOT_SIZE,
    scaleCenterPerCell: EMAIL_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: EMAIL_HIT_LAYER_ID,
    externalHitPositions: EMAIL_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: EMAIL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
