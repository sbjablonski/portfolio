"use client";

import Image from "next/image";
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import { FullBleed } from "@/components/layout/FullBleed";
import {
  getAnimationEffectDuration,
} from "@/lib/motion/scrollSvgPlayback";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import { waitForSvgAnimations } from "@/lib/motion/primeSvgPanel";
import styles from "./BrightspeedHero.module.css";

const SVG_SRC = "/home/brightspeed/hero.svg?v=4";
const POSTER_SRC = "/home/brightspeed/lockup.png";
const SVG_SCOPE = "brightspeed-hero";
/**
 * Figma Vector uses progressive LAYER_BLUR (0 → 44px), so only part of the
 * wash softens. A uniform SVG blur at half that reads too foggy; keep a light
 * feather that matches the subtler Figma read.
 */
const WASH_BLUR_STD_DEVIATION = "8";

function forEachDescendant(root: ParentNode, fn: (el: Element) => void) {
  root.querySelectorAll("*").forEach(fn);
}

/**
 * Soften the Figma angular-gradient Vector wash. Clip stays on the inner
 * group; blur runs on a wrapper so edges feather instead of staying hard.
 */
function withWashLayerBlur(markup: string) {
  if (typeof DOMParser === "undefined") return markup;

  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const root = doc.documentElement;
  const wash = root.querySelector("[data-figma-skip-parse]");
  if (!wash?.parentNode) return markup;

  const ns = "http://www.w3.org/2000/svg";
  let defs = root.querySelector("defs");
  if (!defs) {
    defs = doc.createElementNS(ns, "defs");
    root.appendChild(defs);
  }

  const filterId = `${SVG_SCOPE}--wash-blur`;
  const filter = doc.createElementNS(ns, "filter");
  filter.setAttribute("id", filterId);
  filter.setAttribute("x", "-40%");
  filter.setAttribute("y", "-40%");
  filter.setAttribute("width", "180%");
  filter.setAttribute("height", "180%");
  filter.setAttribute("color-interpolation-filters", "sRGB");

  const blur = doc.createElementNS(ns, "feGaussianBlur");
  blur.setAttribute("in", "SourceGraphic");
  blur.setAttribute("stdDeviation", WASH_BLUR_STD_DEVIATION);
  filter.appendChild(blur);
  defs.appendChild(filter);

  const wrapper = doc.createElementNS(ns, "g");
  wrapper.setAttribute("filter", `url(#${filterId})`);
  wash.parentNode.insertBefore(wrapper, wash);
  wrapper.appendChild(wash);

  return new XMLSerializer().serializeToString(root);
}

function getSubtreeAnimations(root: HTMLElement) {
  return root.getAnimations({ subtree: true });
}

function clearInlineAnimationOverrides(el: HTMLElement | SVGElement) {
  el.style.removeProperty("opacity");
  el.style.removeProperty("transform");
  el.style.removeProperty("animation");
  el.style.removeProperty("animation-play-state");
  el.style.removeProperty("animation-iteration-count");
  el.style.removeProperty("animation-fill-mode");
}

function clearAllHoldCommits(root: HTMLElement) {
  forEachDescendant(root, (el) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    clearInlineAnimationOverrides(el);
  });
  void root.offsetHeight;
}

function hasSvgAnimation(el: Element) {
  if (!(el instanceof HTMLElement || el instanceof SVGElement)) return false;
  const computed = getComputedStyle(el);
  return computed.animationName !== "none" && computed.animationDuration !== "0s";
}

/** Pause every SVG keyframe on the assembled logo (end of the 3s cycle). */
function holdAtLogo(root: HTMLElement) {
  clearAllHoldCommits(root);

  const animatedEls: (HTMLElement | SVGElement)[] = [];

  forEachDescendant(root, (el) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    if (!hasSvgAnimation(el) && el.getAnimations().length === 0) return;
    animatedEls.push(el);
  });

  // Infinite loops treat currentTime === duration as the next cycle's 0%.
  // Run one iteration to the end, then freeze computed styles.
  for (const el of animatedEls) {
    el.style.setProperty("animation-iteration-count", "1", "important");
    el.style.setProperty("animation-fill-mode", "forwards", "important");
  }

  void root.offsetHeight;

  for (const el of animatedEls) {
    for (const anim of el.getAnimations()) {
      try {
        anim.finish();
      } catch {
        try {
          const duration = getAnimationEffectDuration(anim);
          anim.currentTime = Math.max(0, duration - 1);
          anim.pause();
        } catch {
          anim.pause();
        }
      }
    }
  }

  void root.offsetHeight;

  for (const el of animatedEls) {
    const endState = getComputedStyle(el);
    el.style.setProperty("opacity", endState.opacity, "important");
    if (parseFloat(endState.opacity) > 0) {
      el.removeAttribute("opacity");
    }
    if (endState.transform !== "none") {
      el.style.setProperty("transform", endState.transform, "important");
    }
    el.style.setProperty("animation", "none", "important");
  }

  root.classList.remove(styles.isPlaying);
  root.classList.add(styles.isHeld);
}

/** Restart from frame 0 and let the authored `infinite` loops run. */
function playLoop(root: HTMLElement) {
  clearAllHoldCommits(root);
  root.classList.remove(styles.isHeld);
  root.classList.add(styles.isPlaying);

  // Drop leftover WAAPI instances so repeated hover doesn't stack animations.
  for (const anim of getSubtreeAnimations(root)) {
    try {
      anim.cancel();
    } catch {
      /* already finished */
    }
  }

  forEachDescendant(root, (el) => {
    if (!hasSvgAnimation(el)) return;
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    // Re-bind stylesheet animations after hold committed `animation: none`.
    el.style.setProperty("animation", "none", "important");
    void el.getBoundingClientRect();
    el.style.removeProperty("animation");
  });

  void root.offsetHeight;

  for (const anim of getSubtreeAnimations(root)) {
    try {
      anim.currentTime = 0;
      anim.play();
    } catch {
      /* not ready */
    }
  }
}

const MotionSvg = memo(function MotionSvg({
  markup,
  vectorRef,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={vectorRef}
      className={styles.vector}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/**
 * Brightspeed landing hero — Figma Motion SVG held on the assembled logo
 * until hover/focus, then loops for as long as the pointer stays.
 */
export function BrightspeedHero() {
  const reducedMotion = useReducedMotion();
  const vectorRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(false);
  const hoveringRef = useRef(false);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  useEffect(() => {
    if (svgMarkup || reducedMotion) return;

    let cancelled = false;

    fetch(SVG_SRC)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load Brightspeed SVG: ${response.status}`);
        }
        return response.text();
      })
      .then((markup) => {
        if (!cancelled) {
          // Keep authored `infinite` — hover drives play/pause via WAAPI.
          setSvgMarkup(withWashLayerBlur(scopeSvgIds(markup, SVG_SCOPE)));
        }
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup(null);
      });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || reducedMotion) return;

    readyRef.current = false;
    let cancelled = false;

    // Freeze immediately so infinite keyframes don't flash the intro.
    for (const anim of getSubtreeAnimations(vector)) {
      try {
        anim.pause();
      } catch {
        /* not ready */
      }
    }

    void waitForSvgAnimations(vector).then(() => {
      if (cancelled || !vectorRef.current) return;
      readyRef.current = true;
      if (hoveringRef.current) {
        playLoop(vectorRef.current);
      } else {
        holdAtLogo(vectorRef.current);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion]);

  const startLoop = useCallback(() => {
    hoveringRef.current = true;
    const vector = vectorRef.current;
    if (!vector || !readyRef.current || reducedMotion) return;
    playLoop(vector);
  }, [reducedMotion]);

  const stopToLogo = useCallback(() => {
    hoveringRef.current = false;
    const vector = vectorRef.current;
    if (!vector || !readyRef.current || reducedMotion) return;
    holdAtLogo(vector);
  }, [reducedMotion]);

  return (
    <FullBleed>
      <section
        id="home-hero-brightspeed"
        className={styles.hero}
        role="img"
        aria-label="Brightspeed"
        tabIndex={reducedMotion ? undefined : 0}
        onPointerEnter={startLoop}
        onPointerLeave={stopToLogo}
        onFocus={startLoop}
        onBlur={stopToLogo}
      >
        {reducedMotion ? (
          <Image
            src={POSTER_SRC}
            alt="Brightspeed wordmark"
            width={2880}
            height={1200}
            priority
            className={styles.fallback}
            sizes="100vw"
          />
        ) : svgMarkup ? (
          <MotionSvg markup={svgMarkup} vectorRef={vectorRef} />
        ) : null}
      </section>
    </FullBleed>
  );
}
