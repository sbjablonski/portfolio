import { warmPanelImages } from "@/lib/motion/warmPanelImages";

type SanitizeSvg = (markup: string) => string;

const cache = new Map<string, Promise<string>>();

/** Bump when sanitize pipelines change so HMR does not keep stale markup. */
const CACHE_REV = "ext-images-1";

/**
 * Fetch + sanitize an inline SVG once per src. Remount-safe: callers always
 * attach their own .then; a cancelled effect does not poison the cache.
 *
 * External rasters referenced by the SVG are warmed and decoded in parallel
 * so the markup paints complete when injected.
 */
export function loadCachedSvg(
  src: string,
  sanitize: SanitizeSvg,
): Promise<string> {
  const cacheKey = `${CACHE_REV}:${src}`;
  const existing = cache.get(cacheKey);
  if (existing) return existing;

  const markup = fetch(src).then(async (response) => {
    if (!response.ok) {
      throw new Error(`Failed to load SVG ${src}: ${response.status}`);
    }
    return sanitize(await response.text());
  });

  const promise = Promise.all([markup, warmPanelImages(src)])
    .then(([sanitized]) => sanitized)
    .catch((err) => {
      cache.delete(cacheKey);
      throw err;
    });

  cache.set(cacheKey, promise);
  return promise;
}
