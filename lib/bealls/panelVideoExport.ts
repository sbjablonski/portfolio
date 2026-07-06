/** Parse a hex color to Figma 0–1 RGB for video export fills. */
export function hexToFigmaRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = hex.replace("#", "");
  return {
    r: parseInt(normalized.slice(0, 2), 16) / 255,
    g: parseInt(normalized.slice(2, 4), 16) / 255,
    b: parseInt(normalized.slice(4, 6), 16) / 255,
  };
}

/** Page background — matches `--color-background`. */
export const PAGE_BACKGROUND = "#1f1f1f";
