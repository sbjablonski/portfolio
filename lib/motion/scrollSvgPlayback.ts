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

export function holdSvgAtEnd(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  for (const anim of getSubtreeAnimations(root)) {
    try {
      if (anim.playState !== "finished") {
        anim.finish();
      }
    } catch {
      anim.pause();
    }
  }

  root.classList.remove(classNames.isPlaying, classNames.isArmed);
  root.classList.add(classNames.isHeld);
}

export function playSvgFromArmed(
  root: HTMLElement,
  classNames: SvgPlaybackClassNames,
) {
  root.classList.remove(classNames.isHeld, classNames.isPlaying);
  root.classList.add(classNames.isArmed);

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

  root.classList.remove(classNames.isArmed);
  root.classList.add(classNames.isPlaying);
}

export function countAnimationsByState(root: HTMLElement) {
  let running = 0;
  let paused = 0;
  let finished = 0;
  let idle = 0;
  forEachDescendant(root, (el) => {
    for (const anim of el.getAnimations()) {
      if (anim.playState === "running") running += 1;
      else if (anim.playState === "paused") paused += 1;
      else if (anim.playState === "finished") finished += 1;
      else idle += 1;
    }
  });
  return { running, paused, finished, idle };
}
