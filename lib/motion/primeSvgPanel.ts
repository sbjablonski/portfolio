import {
  pauseSvgAtFrameZero,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";

/** Make vector visible first so Chrome registers inline SVG stylesheet animations. */
export function primeSvgPanel(
  vector: HTMLElement,
  classNames: SvgPlaybackClassNames,
  isPrimedClass: string,
) {
  vector.classList.add(isPrimedClass);
  pauseSvgAtFrameZero(vector, classNames);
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
        resolve(count);
        return;
      }
      frames += 1;
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
}
