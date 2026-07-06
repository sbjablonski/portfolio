/** Center band — middle 10% of the viewport. */
export const INLINE_SVG_MOTION_CENTER_IO = {
  rootMargin: "-45% 0px -45% 0px",
  threshold: 0,
} as const;

export type InlineSvgMotionPanelConfig = {
  readonly width: number;
  readonly height: number;
  readonly background?: string;
  readonly poster: string;
  readonly posterWidth: number;
  readonly posterHeight: number;
  readonly animationDurationMs: number;
};
