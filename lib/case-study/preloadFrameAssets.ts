import { prefetchPanelSvg, warmPanelImages } from "@/lib/motion/warmPanelImages";

export type PreloadableFrame = {
  kind?: string;
  display?: { src: string };
  placeholder?: string;
  /** Inline motion panel SVG(s) a composed frame fetches on mount. */
  panelSvgs?: readonly string[];
};

const loadedRasterUrls = new Set<string>();
const warmedPanelSvgs = new Set<string>();

function preloadRaster(src: string) {
  if (!src || loadedRasterUrls.has(src)) return;
  loadedRasterUrls.add(src);

  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

/** Prime the SVG in HTTP cache and decode its external rasters. */
function preloadPanelSvg(src: string) {
  if (!src || warmedPanelSvgs.has(src)) return;
  warmedPanelSvgs.add(src);

  prefetchPanelSvg(src);
  void warmPanelImages(src);
}

function preloadFrame(frame: PreloadableFrame) {
  if (frame.kind === "mockup" && frame.display?.src) {
    preloadRaster(frame.display.src);
    if (frame.placeholder) preloadRaster(frame.placeholder);
    return;
  }

  for (const src of frame.panelSvgs ?? []) preloadPanelSvg(src);
}

/** Preload assets for frames in [index - radius, index + radius]. */
export function preloadFrameWindow(
  frames: readonly PreloadableFrame[],
  index: number,
  radius = 2,
) {
  const start = Math.max(0, index - radius);
  const end = Math.min(frames.length - 1, index + radius);

  for (let i = start; i <= end; i += 1) {
    const frame = frames[i];
    if (frame) preloadFrame(frame);
  }
}

/** Eager preload on first paint — first mockup panel only (hero is composed). */
export function preloadInitialFrames(frames: readonly PreloadableFrame[]) {
  const firstMockup = frames.find(
    (frame) => frame.kind === "mockup" && frame.display?.src,
  );
  if (firstMockup?.display) preloadRaster(firstMockup.display.src);
}

export function clearPreloadCacheForTests() {
  loadedRasterUrls.clear();
  warmedPanelSvgs.clear();
}
