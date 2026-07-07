import {
  FLORIDA_EMAIL_FRAME_IDS,
  FLORIDA_EMAIL_FRAME_POSITIONS,
  FLORIDA_EMAIL_HIT_LAYER_ID,
  FLORIDA_EMAIL_SCALE_ORIGIN,
  FLORIDA_EMAIL_SCOPED_ID_PREFIX,
  FLORIDA_EMAIL_SLOT_SIZE,
} from "@/lib/bealls/florida/emailPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Florida email mockup on hover. */
export function wireFloridaEmailCellHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: FLORIDA_EMAIL_SCOPED_ID_PREFIX,
    cellFrameIds: FLORIDA_EMAIL_FRAME_IDS,
    hitTargetSizePerCell: FLORIDA_EMAIL_SLOT_SIZE,
    scaleCenterPerCell: FLORIDA_EMAIL_SCALE_ORIGIN,
    useStableHitTarget: true,
    hitLayerFrameId: FLORIDA_EMAIL_HIT_LAYER_ID,
    externalHitPositions: FLORIDA_EMAIL_FRAME_POSITIONS,
    disableFramePointerEvents: true,
    scaleOuterWrapper: true,
    skipFrameRootReplay: true,
  });
}
