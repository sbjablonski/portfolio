import { INTRO_HERO_HOVER_GROUP_IDS } from "@/lib/home/introHeroHoverGroups";

function hasSvgAnimation(el: Element) {
  if (!(el instanceof HTMLElement || el instanceof SVGElement)) return false;
  const computed = getComputedStyle(el);
  return computed.animationName !== "none" && computed.animationDuration !== "0s";
}

function animatedDescendants(group: Element) {
  const elements: (HTMLElement | SVGElement)[] = [];
  const visit = (el: Element) => {
    if (hasSvgAnimation(el) && (el instanceof HTMLElement || el instanceof SVGElement)) {
      elements.push(el);
    }
  };
  visit(group);
  group.querySelectorAll("*").forEach(visit);
  return elements;
}

function restartAnimation(el: HTMLElement | SVGElement) {
  for (const anim of el.getAnimations()) {
    try {
      anim.cancel();
    } catch {
      /* already gone */
    }
  }
  el.style.setProperty("animation", "none", "important");
  void el.getBoundingClientRect();
  el.style.removeProperty("animation");
  el.style.setProperty("animation-iteration-count", "1", "important");
  el.style.setProperty("animation-fill-mode", "forwards", "important");
}

function holdAtEnd(el: HTMLElement | SVGElement) {
  for (const anim of el.getAnimations()) {
    try {
      if (anim.playState !== "finished") anim.finish();
    } catch {
      try {
        anim.pause();
      } catch {
        /* already gone */
      }
    }
  }
}

function introIsPlaying() {
  return document.documentElement.dataset.homeEntrance === "pending";
}

const REPLAY_UNLOCK_MS = 2200;

/**
 * Replay each intro lockup’s entrance motion on hover.
 * Horse is left unwired — a later pass will own that group.
 *
 * CONCEPT AND CRAFT stays painted-only (its box overlaps the horse). Entrance
 * keyframes start at opacity 0, which would otherwise fire leave/enter and
 * strobe the replay. Ignore those until the one-shot finishes.
 */
export function wireIntroHeroHovers(root: HTMLElement, signal: AbortSignal) {
  for (const groupId of INTRO_HERO_HOVER_GROUP_IDS) {
    const group = root.querySelector(`#${CSS.escape(groupId)}`);
    if (!(group instanceof SVGGraphicsElement)) continue;

    let replaying = false;

    const onEnter = () => {
      if (signal.aborted || introIsPlaying() || replaying) return;
      const elements = animatedDescendants(group);
      if (!elements.length) return;

      replaying = true;
      for (const el of elements) restartAnimation(el);

      const timeout = window.setTimeout(() => {
        replaying = false;
      }, REPLAY_UNLOCK_MS);
      signal.addEventListener("abort", () => window.clearTimeout(timeout), {
        once: true,
      });
    };

    const onLeave = () => {
      if (signal.aborted || replaying) return;
      for (const el of animatedDescendants(group)) {
        holdAtEnd(el);
      }
    };

    group.addEventListener("pointerenter", onEnter, { signal });
    group.addEventListener("pointerleave", onLeave, { signal });
  }
}
