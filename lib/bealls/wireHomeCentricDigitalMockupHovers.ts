import {
  HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS,
  HOME_CENTRIC_DIGITAL_FRAME_IDS,
  HOME_CENTRIC_DIGITAL_HIT_LAYER_ID,
  HOME_CENTRIC_DIGITAL_POSITIONS,
  HOME_CENTRIC_DIGITAL_SCALE_ORIGIN,
  HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX,
  HOME_CENTRIC_DIGITAL_SLOT_SIZE,
} from "@/lib/bealls/homeCentric/digitalPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric digital kiosk on hover. */
export function wireHomeCentricDigitalMockupHovers(root: HTMLElement, signal: AbortSignal) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX,
    cellFrameIds: HOME_CENTRIC_DIGITAL_FRAME_IDS,
    hitTargetSize: HOME_CENTRIC_DIGITAL_SLOT_SIZE,
    scaleCenter: HOME_CENTRIC_DIGITAL_SCALE_ORIGIN,
    cellClipSize: HOME_CENTRIC_DIGITAL_SLOT_SIZE,
    clipAllCells: true,
    useStableHitTarget: true,
    hitLayerFrameId: HOME_CENTRIC_DIGITAL_HIT_LAYER_ID,
    externalHitPositions: HOME_CENTRIC_DIGITAL_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
