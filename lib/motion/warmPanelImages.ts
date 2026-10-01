import { panelImagesFor } from "@/lib/motion/panelImages";

const warmed = new Map<string, Promise<void>>();

function warmImage(url: string): Promise<void> {
  const existing = warmed.get(url);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    if (typeof Image === "undefined") {
      resolve();
      return;
    }
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    img
      .decode()
      .catch(() => {
        /* unsupported or broken — let the SVG <image> fall back */
      })
      .finally(resolve);
  });

  warmed.set(url, promise);
  return promise;
}

/**
 * Fetch + decode the external rasters an inline panel SVG references so the
 * markup paints complete on mount instead of popping images in mid-animation.
 * Resolves once every image has settled (never rejects).
 */
export function warmPanelImages(svgSrc: string): Promise<void> {
  const urls = panelImagesFor(svgSrc);
  if (urls.length === 0) return Promise.resolve();
  return Promise.all(urls.map(warmImage)).then(() => undefined);
}

/** Fire-and-forget HTTP warm for an SVG so a later `loadCachedSvg` is a cache hit. */
export function prefetchPanelSvg(svgSrc: string) {
  if (typeof fetch === "undefined") return;
  void fetch(svgSrc).catch(() => {});
}
