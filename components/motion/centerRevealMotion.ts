export const EASE_IN_OUT_EXPO = [0.87, 0, 0.13, 1] as const;

export const CENTER_REVEAL = {
  centerTolerance: 0.15,
  inViewAmount: 0.2,
  duration: 0.4,
  exitDelay: 0.15,
  minScale: 0.9,
  /** Viewport-height fraction over which scale ramps from min to full. */
  scaleRange: 0.5,
  /** Viewport-height fraction held at max scale before shrinking on scroll-away. */
  scaleHang: 0.25,
} as const;

export function showcaseFadeTransition(visible: boolean, emphasis = false) {
  return {
    duration: emphasis ? 0.8 : CENTER_REVEAL.duration,
    ease: EASE_IN_OUT_EXPO,
    delay: visible ? 0 : CENTER_REVEAL.exitDelay,
  };
}

export function easeInOutSine(t: number): number {
  return (1 - Math.cos(Math.PI * t)) / 2;
}

export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - 2 ** (-10 * t);
}

/** 0 at max distance, 1 when the element center is within the hang zone. */
export function centerProgress(
  rect: DOMRect,
  viewHeight: number,
  scaleRange: number,
  scaleHang: number = CENTER_REVEAL.scaleHang,
): number {
  const viewCenter = viewHeight / 2;
  const elementCenter = rect.top + rect.height / 2;
  const distance = Math.abs(elementCenter - viewCenter);
  const range = viewHeight * scaleRange;
  const hang = viewHeight * scaleHang;

  if (distance <= hang) {
    return 1;
  }

  const shrinkRange = range - hang;
  if (shrinkRange <= 0) {
    return 0;
  }

  return 1 - Math.min((distance - hang) / shrinkRange, 1);
}
