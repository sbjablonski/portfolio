import {
  getAnimationEffectDuration,
  pauseSvgAtFrameZero,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";

const XLINK_NS = "http://www.w3.org/1999/xlink";

/** Make vector visible first so Chrome registers inline SVG stylesheet animations. */
export function primeSvgPanel(
  vector: HTMLElement,
  classNames: SvgPlaybackClassNames,
  isPrimedClass: string,
) {
  vector.dataset.svgPlayback = "";
  vector.classList.add(isPrimedClass);
  pauseSvgAtFrameZero(vector, classNames);
}

function nextFrame() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });
}

/** Decode embedded `<image>` hrefs so the first transform paint is not soft. */
export async function decodeSvgImages(root: HTMLElement) {
  const nodes = [...root.querySelectorAll("image")];
  if (!nodes.length) return;

  await Promise.all(
    nodes.map(async (node) => {
      const href =
        node.getAttribute("href") ||
        node.getAttributeNS(XLINK_NS, "href") ||
        node.getAttribute("xlink:href");
      if (!href) return;

      const img = new Image();
      img.src = href;
      try {
        await img.decode();
      } catch {
        /* broken or unsupported */
      }
    }),
  );
}

/**
 * Force a compositor pass on paused SVG keyframes while hidden.
 * First visible play is often soft until Chrome has built transform layers.
 */
export async function warmupSvgCompositor(root: HTMLElement) {
  const prevOpacity = root.style.opacity;
  root.style.opacity = "0";
  void root.getBoundingClientRect();

  const anims = root.getAnimations({ subtree: true });
  for (const anim of anims) {
    try {
      anim.pause();
      const duration = getAnimationEffectDuration(anim);
      anim.currentTime = Math.min(48, Math.max(16, duration * 0.08));
    } catch {
      /* not ready */
    }
  }

  void root.getBoundingClientRect();
  await nextFrame();
  await nextFrame();

  for (const anim of anims) {
    try {
      anim.pause();
      anim.currentTime = 0;
    } catch {
      /* not ready */
    }
  }

  if (prevOpacity) {
    root.style.opacity = prevOpacity;
  } else {
    root.style.removeProperty("opacity");
  }

  void root.getBoundingClientRect();
  await nextFrame();
}

async function settleSvgPlayback(root: HTMLElement) {
  root.dataset.svgPlayback = "";
  await decodeSvgImages(root);
  await warmupSvgCompositor(root);
}

/** Poll until Web Animations API sees SVG keyframes (Chrome needs visible layout). */
export function waitForSvgAnimations(
  root: HTMLElement,
  maxFrames = 60,
): Promise<number> {
  return new Promise((resolve) => {
    let frames = 0;

    const tick = () => {
      const count = root.getAnimations({ subtree: true }).length;
      if (count > 0 || frames >= maxFrames) {
        void settleSvgPlayback(root).finally(() => resolve(count));
        return;
      }
      frames += 1;
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
}
