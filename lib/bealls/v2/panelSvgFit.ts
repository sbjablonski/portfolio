import type { PanelViewBox } from "@/lib/bealls/v2/panelViewBox";
import { formatPanelViewBox } from "@/lib/bealls/v2/panelViewBox";

const SLICE = 'preserveAspectRatio="xMinYMid slice"';

function patchSvgOpenTag(
  markup: string,
  patch: (attrs: string) => string,
): string {
  return markup.replace(/<svg\b([^>]*)>/, (_match, attrs: string) => {
    const stripped = attrs
      .replace(/\spreserveAspectRatio="[^"]*"/g, "")
      .replace(/\swidth="[^"]*"/g, "")
      .replace(/\sheight="[^"]*"/g, "");
    const nextAttrs = patch(stripped);
    return `<svg${nextAttrs} ${SLICE}>`;
  });
}

/** Crop to the grid’s tight bounds, then fill the cols 3–10 slot. */
export function applyPanelViewBoxFit(
  markup: string,
  box: PanelViewBox,
): string {
  const viewBox = formatPanelViewBox(box);
  return patchSvgOpenTag(markup, (attrs) => {
    let next = attrs.replace(/\sviewBox="[^"]*"/, ` viewBox="${viewBox}"`);
    if (!/\sviewBox=/.test(next)) {
      next += ` viewBox="${viewBox}"`;
    }
    return next;
  });
}

const MEET = 'preserveAspectRatio="xMidYMid meet"';

function patchSvgOpenTagMeet(
  markup: string,
  patch: (attrs: string) => string,
): string {
  return markup.replace(/<svg\b([^>]*)>/, (_match, attrs: string) => {
    const stripped = attrs
      .replace(/\spreserveAspectRatio="[^"]*"/g, "")
      .replace(/\swidth="[^"]*"/g, "")
      .replace(/\sheight="[^"]*"/g, "");
    const nextAttrs = patch(stripped);
    return `<svg${nextAttrs} ${MEET}>`;
  });
}

/** Fit entire artboard band inside the slot — no slice crop (Bealls posters only). */
export function applyPanelViewBoxMeet(
  markup: string,
  box: PanelViewBox,
): string {
  const viewBox = formatPanelViewBox(box);
  return patchSvgOpenTagMeet(markup, (attrs) => {
    let next = attrs.replace(/\sviewBox="[^"]*"/, ` viewBox="${viewBox}"`);
    if (!/\sviewBox=/.test(next)) {
      next += ` viewBox="${viewBox}"`;
    }
    return next;
  });
}
