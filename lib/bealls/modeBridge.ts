import {
  BEALLS_V2_FRAMES,
  BEALLS_V2_SHIPPED_FRAMES,
} from "@/lib/bealls/v2/frames";

const ANCHOR_ATTR = "data-bealls-frame";
const ACTIVE_FRAME_ATTR = "data-bealls-active-frame";

/** Last known Bealls beat — survives frame ↔ scroll remounts on resize. */
let pendingFrameId: string | null = null;

/** True after a mode cross until scroll restore consumes it (skips first-load jump). */
let restorePending = false;

export function setBeallsBridgeFrameId(id: string | null) {
  if (!id) return;
  pendingFrameId = id;
}

/** Drop the beat when leaving `/work/bealls` (not on frame ↔ scroll resize). */
export function clearBeallsBridge() {
  pendingFrameId = null;
  restorePending = false;
}

export function peekBeallsBridgeFrameId() {
  return pendingFrameId;
}

/** Mark that the next scroll mount should restore this beat. */
export function markBeallsBridgeRestore() {
  restorePending = true;
}

export function consumeBeallsBridgeRestore(): string | null {
  if (!restorePending) return null;
  restorePending = false;
  return pendingFrameId;
}

/**
 * Snapshot the live beat from the DOM before React swaps mode trees.
 * Call synchronously from the matchMedia change handler.
 */
export function captureBeallsBridgeFromDom() {
  const active = document.querySelector(`[${ACTIVE_FRAME_ATTR}]`);
  const activeId = active?.getAttribute(ACTIVE_FRAME_ATTR);
  if (activeId) {
    setBeallsBridgeFrameId(activeId);
    return;
  }

  const id = centeredScrollFrameId(document);
  if (id) setBeallsBridgeFrameId(id);
}

export function beallsFrameAnchorSelector(frameId: string) {
  return `[${ANCHOR_ATTR}="${CSS.escape(frameId)}"]`;
}

export { ACTIVE_FRAME_ATTR };

/** Shipped frame index for a bridge id (walks back if the id is not shipped yet). */
export function shippedIndexForBridgeFrameId(frameId: string | null): number {
  if (!frameId) return 0;

  const direct = BEALLS_V2_SHIPPED_FRAMES.findIndex((frame) => frame.id === frameId);
  if (direct >= 0) return direct;

  const fullIndex = BEALLS_V2_FRAMES.findIndex((frame) => frame.id === frameId);
  if (fullIndex < 0) return 0;

  for (let i = fullIndex; i >= 0; i--) {
    const id = BEALLS_V2_FRAMES[i]?.id;
    if (!id) continue;
    const shipped = BEALLS_V2_SHIPPED_FRAMES.findIndex((frame) => frame.id === id);
    if (shipped >= 0) return shipped;
  }

  return 0;
}

/** Prefer an exact scroll anchor; otherwise the nearest earlier frame that has one. */
export function findScrollAnchor(
  root: ParentNode,
  frameId: string | null,
): HTMLElement | null {
  if (!frameId) return null;

  const exact = root.querySelector<HTMLElement>(beallsFrameAnchorSelector(frameId));
  if (exact) return exact;

  const fullIndex = BEALLS_V2_FRAMES.findIndex((frame) => frame.id === frameId);
  if (fullIndex < 0) return null;

  for (let i = fullIndex; i >= 0; i--) {
    const id = BEALLS_V2_FRAMES[i]?.id;
    if (!id) continue;
    const el = root.querySelector<HTMLElement>(beallsFrameAnchorSelector(id));
    if (el) return el;
  }

  return null;
}

/**
 * Frame id whose scroll anchor is closest to the viewport center.
 * Prefers the anchor that covers the center line when several overlap.
 */
export function centeredScrollFrameId(root: ParentNode): string | null {
  const anchors = [
    ...root.querySelectorAll<HTMLElement>(`[${ANCHOR_ATTR}]`),
  ];
  if (!anchors.length) return null;

  const viewportCenter = window.innerHeight / 2;
  let bestId: string | null = null;
  let bestDist = Infinity;
  let coveringId: string | null = null;
  let coveringDist = Infinity;

  for (const el of anchors) {
    const id = el.getAttribute(ANCHOR_ATTR);
    if (!id) continue;
    const rect = el.getBoundingClientRect();
    if (rect.height <= 0) continue;
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue;

    const mid = rect.top + rect.height / 2;
    const dist = Math.abs(mid - viewportCenter);

    if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
      if (dist < coveringDist) {
        coveringDist = dist;
        coveringId = id;
      }
      continue;
    }

    if (dist < bestDist) {
      bestDist = dist;
      bestId = id;
    }
  }

  return coveringId ?? bestId;
}

/** Scroll so the beat sits on the viewport center (matches detection). */
export function scrollToBeallsAnchor(anchor: HTMLElement, frameId: string) {
  if (frameId === "hero") {
    window.scrollTo(0, 0);
    return;
  }
  anchor.scrollIntoView({ block: "center", inline: "nearest" });
}
