import {
  BEALLS_V2_HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_HIT_LAYER_ID,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_POSITIONS,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_SCALE_ORIGIN,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX,
  BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE,
} from "@/lib/bealls/v2/homeCentricDigitalPanel";
import { wireSvgCellHovers } from "@/lib/motion/wireSvgCellHovers";

/** Scale and replay each Home Centric v2 digital kiosk on hover. */
export function wireBeallsV2HomeCentricDigitalMockupHovers(
  root: HTMLElement,
  signal: AbortSignal,
) {
  wireSvgCellHovers(root, signal, {
    scopedIdPrefix: BEALLS_V2_HOME_CENTRIC_DIGITAL_SCOPED_ID_PREFIX,
    cellFrameIds: BEALLS_V2_HOME_CENTRIC_DIGITAL_FRAME_IDS,
    hitTargetSize: BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE,
    scaleCenter: BEALLS_V2_HOME_CENTRIC_DIGITAL_SCALE_ORIGIN,
    cellClipSize: BEALLS_V2_HOME_CENTRIC_DIGITAL_SLOT_SIZE,
    clipAllCells: true,
    useStableHitTarget: true,
    hitLayerFrameId: BEALLS_V2_HOME_CENTRIC_DIGITAL_HIT_LAYER_ID,
    externalHitPositions: BEALLS_V2_HOME_CENTRIC_DIGITAL_POSITIONS,
    disableFramePointerEvents: true,
    skipFrameRootReplay: true,
    replaySeekMsPerCell: BEALLS_V2_HOME_CENTRIC_DIGITAL_CONTENT_REPLAY_SEEK_MS,
    scaleOuterWrapper: true,
  });
}
