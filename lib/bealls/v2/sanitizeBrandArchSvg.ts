import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";

/** Figma Brand Logos band (885:41505) — 874×70. */
export const BEALLS_V2_BRAND_ARCH_LOGOS = {
  width: 874,
  height: 70,
} as const;

const PANEL_VIEWBOX = `0 0 ${BEALLS_V2_BRAND_ARCH_LOGOS.width} ${BEALLS_V2_BRAND_ARCH_LOGOS.height}`;

/** Strip Figma export chrome; keep the Brand Logos vectors only. */
export function sanitizeBrandArchSvg(markup: string): string {
  if (typeof DOMParser === "undefined") return markup;

  const scoped = scopeSvgIds(markup, "bealls-brand-arch");
  const doc = new DOMParser().parseFromString(scoped, "image/svg+xml");
  const root = doc.documentElement;

  const brandLogos = [...root.querySelectorAll("g")].find((node) =>
    node.getAttribute("id")?.includes("Brand Logos"),
  );
  if (!brandLogos) return scoped;

  const clean = doc.implementation.createDocument(
    "http://www.w3.org/2000/svg",
    "svg",
    null,
  );
  const svg = clean.documentElement;
  svg.setAttribute("width", String(BEALLS_V2_BRAND_ARCH_LOGOS.width));
  svg.setAttribute("height", String(BEALLS_V2_BRAND_ARCH_LOGOS.height));
  svg.setAttribute("viewBox", PANEL_VIEWBOX);
  svg.setAttribute("fill", "none");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.setAttribute("aria-hidden", "true");

  for (const child of [...brandLogos.childNodes]) {
    svg.appendChild(clean.importNode(child, true));
  }

  // Keep clipPath defs referenced by the logos band.
  const defs = root.querySelector("defs");
  if (defs) {
    svg.appendChild(clean.importNode(defs, true));
  }

  return new XMLSerializer().serializeToString(svg);
}
