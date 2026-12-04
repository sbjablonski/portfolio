import { getImageProps } from "next/image";
import type { ArchiveLiveKind, ArchiveStoryFrame } from "@/lib/archive/content";
import { prefetchPanelSvg, warmPanelImages } from "@/lib/motion/warmPanelImages";

/** Match HomeStageEntrance — don't block open forever on a bad asset. */
const MAX_WAIT_MS = 6000;

/** Keep in sync with ArchiveStory's <Image> props. */
const STORY_IMAGE = {
  sizes: "(max-width: 1024px) 90vw, min(960px, 70vw)",
  quality: 90,
} as const;

/** SrcSet widths that cover the story sizes query at 1×–2× DPR. */
const STORY_PRELOAD_WIDTHS = new Set([1080, 1920, 3840]);

const warmedUrls = new Map<string, Promise<void>>();

/**
 * Fetch + decode a URL. Settles on load or error so a missing slide cannot
 * hang the overlay open path (unlike decode()-only, which can stall on 400s).
 */
function warmUrl(url: string): Promise<void> {
  if (!url) return Promise.resolve();

  const existing = warmedUrls.get(url);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    if (typeof Image === "undefined") {
      resolve();
      return;
    }

    const img = new Image();
    img.decoding = "async";

    const settle = () => {
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
      resolve();
    };

    const onLoad = () => {
      img
        .decode()
        .catch(() => {
          /* decode unsupported — bitmap is still available */
        })
        .finally(settle);
    };

    const onError = () => settle();

    img.addEventListener("load", onLoad);
    img.addEventListener("error", onError);
    img.src = url;

    if (img.complete) {
      if (img.naturalWidth > 0) onLoad();
      else onError();
    }
  });

  warmedUrls.set(url, promise);
  return promise;
}

/** Public path plus the Next Image variants the story carousel is likely to request. */
function storyStillUrls(frame: ArchiveStoryFrame): string[] {
  const urls = new Set<string>([frame.src]);

  // Next leaves many SVGs unoptimized; the public path is what paints.
  if (frame.src.endsWith(".svg")) return [...urls];

  try {
    const { props } = getImageProps({
      alt: "",
      src: frame.src,
      width: frame.width,
      height: frame.height,
      sizes: STORY_IMAGE.sizes,
      quality: STORY_IMAGE.quality,
    });
    if (props.src) urls.add(props.src);
    if (props.srcSet) {
      for (const candidate of props.srcSet.split(",")) {
        const [src, descriptor] = candidate.trim().split(/\s+/);
        if (!src) continue;
        const width = Number.parseInt(descriptor ?? "", 10);
        if (STORY_PRELOAD_WIDTHS.has(width) || src === props.src) {
          urls.add(src);
        }
      }
    }
  } catch {
    /* getImageProps unavailable — public path alone still warms the origin file */
  }

  return [...urls];
}

function withTimeout(ready: Promise<unknown>, ms: number): Promise<void> {
  return new Promise((resolve) => {
    const timer = window.setTimeout(resolve, ms);
    ready.finally(() => {
      window.clearTimeout(timer);
      resolve();
    });
  });
}

/**
 * Decode every still (and live-panel raster) for an archive overlay before it
 * mounts, so the carousel never paints empty frames on open.
 */
export function preloadOverlayImages(
  frames: readonly ArchiveStoryFrame[],
  liveSvgsFor: (kind: ArchiveLiveKind) => readonly string[],
): Promise<void> {
  if (typeof window === "undefined" || frames.length === 0) {
    return Promise.resolve();
  }

  const tasks: Promise<void>[] = [];

  for (const frame of frames) {
    if (frame.live) {
      for (const svg of liveSvgsFor(frame.live)) {
        prefetchPanelSvg(svg);
        tasks.push(warmPanelImages(svg));
      }
    } else {
      for (const url of storyStillUrls(frame)) {
        tasks.push(warmUrl(url));
      }
    }

    if (frame.plate?.startsWith("/")) {
      tasks.push(warmUrl(frame.plate));
    }
  }

  return withTimeout(Promise.all(tasks), MAX_WAIT_MS);
}

export function clearOverlayPreloadCacheForTests() {
  warmedUrls.clear();
}
