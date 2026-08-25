export function forEachDescendant(root: ParentNode, fn: (el: Element) => void) {
  root.querySelectorAll("*").forEach(fn);
}

export type SvgPlaybackClassNames = {
  isArmed: string;
  isPlaying: string;
  isHeld: string;
};

function getSubtreeAnimations(root: HTMLElement): Animation[] {
  return root.getAnimations({ subtree: true });
}

export function pauseSvgAtFrameZero(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  root.classList.remove(
    classNames.isPlaying,
    classNames.isHeld,
    classNames.isArmed,
  );
  root.classList.add(classNames.isArmed);
  delete root.dataset.svgPlaying;

  for (const anim of getSubtreeAnimations(root)) {
    anim.pause();
    try {
      anim.currentTime = 0;
    } catch {
      /* already at 0 */
    }
  }
}

export function rearmFromHold(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  pauseSvgAtFrameZero(root, classNames);
}

export function getAnimationEffectDuration(anim: Animation): number {
  const effect = anim.effect;
  if (effect instanceof KeyframeEffect) {
    const duration = effect.getComputedTiming().duration;
    if (typeof duration === "number" && duration > 0 && Number.isFinite(duration)) {
      return duration;
    }
  }
  return 3000;
}

export function holdSvgAtEnd(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  for (const anim of getSubtreeAnimations(root)) {
    try {
      const currentTime =
        typeof anim.currentTime === "number" ? anim.currentTime : 0;
      const effectDuration = getAnimationEffectDuration(anim);

      if (currentTime < effectDuration - 1) {
        anim.finish();
      } else {
        anim.pause();
      }
    } catch {
      anim.pause();
    }
  }

  root.classList.remove(classNames.isPlaying, classNames.isArmed);
  root.classList.add(classNames.isHeld);
  delete root.dataset.svgPlaying;
}

export function playSvgFromArmed(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  root.classList.remove(classNames.isHeld, classNames.isPlaying, classNames.isArmed);

  const anims = getSubtreeAnimations(root);

  for (const anim of anims) {
    try {
      anim.pause();
      anim.currentTime = 0;
    } catch {
      /* not ready */
    }
  }

  for (const anim of anims) {
    try {
      anim.play();
    } catch {
      /* not ready */
    }
  }

  root.classList.add(classNames.isPlaying);
  root.dataset.svgPlaying = "";
}
