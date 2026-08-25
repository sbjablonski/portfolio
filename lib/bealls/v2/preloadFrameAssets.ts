import type { BeallsV2Frame } from "@/lib/bealls/v2/frames";

const loadedRasterUrls = new Set<string>();

function preloadRaster(src: string) {
  if (!src || loadedRasterUrls.has(src)) return;
  loadedRasterUrls.add(src);

  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

/** Preload raster assets for frames in [index - radius, index + radius]. */
export function preloadFrameWindow(
  frames: readonly BeallsV2Frame[],
  index: number,
  radius = 2,
) {
  const start = Math.max(0, index - radius);
  const end = Math.min(frames.length - 1, index + radius);

  for (let i = start; i <= end; i += 1) {
    const frame = frames[i];
    if (!frame || frame.kind !== "mockup") continue;

    preloadRaster(frame.display.src);
    if (frame.placeholder) preloadRaster(frame.placeholder);
  }
}

/** Eager preload on first paint — first mockup panel only (hero is composed). */
export function preloadInitialFrames(frames: readonly BeallsV2Frame[]) {
  const firstMockup = frames.find((frame) => frame.kind === "mockup");
  if (firstMockup) preloadRaster(firstMockup.display.src);
}

export function clearPreloadCacheForTests() {
  loadedRasterUrls.clear();
}
