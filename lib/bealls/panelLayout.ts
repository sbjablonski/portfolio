/** Figma desktop canvas — matches `--grid-width-full` in tokens.css. */
export const FIGMA_CANVAS_WIDTH = 1440;

/** Figma layout guide width — matches `--grid-width-layout-guide` in tokens.css. */
export const FIGMA_LAYOUT_GUIDE_WIDTH = 754;

/** Figma showcase panel frame width — matches `--grid-width-panel` in tokens.css. */
export const FIGMA_PANEL_WIDTH = 1268;

/** Panel frame scale at scroll start — layout guide / canvas (754 / 1440). */
export const PANEL_MIN_SCALE = FIGMA_LAYOUT_GUIDE_WIDTH / FIGMA_CANVAS_WIDTH;

/** Animated panel max scale — panel frame / canvas (1268 / 1440). */
export const PANEL_START_SCALE = FIGMA_PANEL_WIDTH / FIGMA_CANVAS_WIDTH;
export const ANIMATED_PANEL_MAX_SCALE = PANEL_START_SCALE;
