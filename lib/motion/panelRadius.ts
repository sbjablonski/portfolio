/** Figma panel / 9-up cell corner radius (px in the composed artboard). */
export const PANEL_CORNER_RADIUS_PX = 4;

/**
 * Clip rects sit in pre-scale cell space inside V2 KOP exports. Divide the
 * artboard radius by the outer export scale so corners read as 4px after scale.
 */
export function brandGridCellClipRadius(exportScale = 1): number {
  if (!exportScale || exportScale <= 0) return PANEL_CORNER_RADIUS_PX;
  return PANEL_CORNER_RADIUS_PX / exportScale;
}

type CellSize = { width: number; height: number };

/**
 * Bake Figma corner radius onto cell clipPath rects (optional size filter so
 * nested half-cell masks are left alone).
 */
export function applySvgClipCornerRadius(
  markup: string,
  radius: number = PANEL_CORNER_RADIUS_PX,
  cellSize?: CellSize,
): string {
  if (typeof DOMParser === "undefined") return markup;

  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = doc.documentElement;
  if (!root || root.querySelector("parsererror")) return markup;

  for (const rect of root.querySelectorAll("clipPath > rect")) {
    if (cellSize) {
      const w = Number.parseFloat(rect.getAttribute("width") ?? "");
      const h = Number.parseFloat(rect.getAttribute("height") ?? "");
      if (
        !Number.isFinite(w) ||
        !Number.isFinite(h) ||
        Math.abs(w - cellSize.width) > 1 ||
        Math.abs(h - cellSize.height) > 1
      ) {
        continue;
      }
    }
    rect.setAttribute("rx", String(radius));
    rect.setAttribute("ry", String(radius));
  }

  return new XMLSerializer().serializeToString(root);
}
