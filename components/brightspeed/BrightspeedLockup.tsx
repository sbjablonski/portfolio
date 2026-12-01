"use client";

import Image from "next/image";
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import {
  getAnimationEffectDuration,
} from "@/lib/motion/scrollSvgPlayback";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import { waitForSvgAnimations } from "@/lib/motion/primeSvgPanel";
import styles from "./BrightspeedLockup.module.css";

const SVG_SRC = "/home/brightspeed/hero.svg?v=4";
const POSTER_SRC = "/home/brightspeed/lockup.png";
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
function withWashLayerBlur(markup: string, scope: string) {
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

  const filterId = `${scope}--wash-blur`;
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
function holdAtLogo(root: HTMLElement, playingClass: string, heldClass: string) {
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

  root.classList.remove(playingClass);
  root.classList.add(heldClass);
}

/** Restart from frame 0 and let the authored `infinite` loops run. */
function playLoop(root: HTMLElement, playingClass: string, heldClass: string) {
  clearAllHoldCommits(root);
  root.classList.remove(heldClass);
  root.classList.add(playingClass);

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

function applyAspect(svg: Element, mode: "slice" | "meet") {
  if (!(svg instanceof SVGSVGElement)) return;
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute(
    "preserveAspectRatio",
    mode === "slice" ? "xMidYMid slice" : "xMidYMid meet",
  );
}

const MotionSvg = memo(function MotionSvg({
  markup,
  washMarkup,
  vectorRef,
  cover = false,
}: {
  markup: string;
  washMarkup?: string | null;
  vectorRef: RefObject<HTMLDivElement | null>;
  cover?: boolean;
}) {
  useLayoutEffect(() => {
    const host = vectorRef.current;
    if (!host || !cover) return;

    const fit = () => {
      const svgs = host.querySelectorAll("svg");
      if (svgs[0]) applyAspect(svgs[0], "slice");
      if (svgs[1]) applyAspect(svgs[1], "meet");
    };
    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(host);
    return () => observer.disconnect();
  }, [markup, washMarkup, cover, vectorRef]);

  if (cover && washMarkup) {
    return (
      <div ref={vectorRef} className={styles.vector} aria-hidden>
        <div
          className={styles.washLayer}
          dangerouslySetInnerHTML={{ __html: washMarkup }}
        />
        <div
          className={styles.lockupLayer}
          dangerouslySetInnerHTML={{ __html: markup }}
        />
      </div>
    );
  }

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
 * Brightspeed wordmark lockup — shared by the landing hero and case study.
 * `hold-hover` freezes on the assembled logo until pointer/focus; `loop` plays.
 */
export function BrightspeedLockup({
  scope,
  playback,
  priority = false,
  cover = false,
}: {
  scope: string;
  playback: "hold-hover" | "loop";
  priority?: boolean;
  /** Fill the host frame (case-study 784 / 700 bands) without cropping the lockup. */
  cover?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const vectorRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(false);
  const hoveringRef = useRef(false);
  const [rawSvg, setRawSvg] = useState<string | null>(null);
  const holdHover = playback === "hold-hover";

  const svgMarkup = useMemo(
    () => (rawSvg ? withWashLayerBlur(scopeSvgIds(rawSvg, scope), scope) : null),
    [rawSvg, scope],
  );
  const washMarkup = useMemo(
    () =>
      cover && rawSvg
        ? withWashLayerBlur(scopeSvgIds(rawSvg, `${scope}-wash`), `${scope}-wash`)
        : null,
    [cover, rawSvg, scope],
  );

  useEffect(() => {
    if (rawSvg || reducedMotion) return;

    let cancelled = false;

    fetch(SVG_SRC)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load Brightspeed SVG: ${response.status}`);
        }
        return response.text();
      })
      .then((markup) => {
        if (!cancelled) setRawSvg(markup);
      })
      .catch(() => {
        if (!cancelled) setRawSvg(null);
      });

    return () => {
      cancelled = true;
    };
  }, [rawSvg, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || reducedMotion) return;

    if (!holdHover) return;

    readyRef.current = false;
    let cancelled = false;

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
        playLoop(vectorRef.current, styles.isPlaying, styles.isHeld);
      } else {
        holdAtLogo(vectorRef.current, styles.isPlaying, styles.isHeld);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion, holdHover]);

  const startLoop = useCallback(() => {
    hoveringRef.current = true;
    const vector = vectorRef.current;
    if (!vector || !readyRef.current || reducedMotion) return;
    playLoop(vector, styles.isPlaying, styles.isHeld);
  }, [reducedMotion]);

  const stopToLogo = useCallback(() => {
    hoveringRef.current = false;
    const vector = vectorRef.current;
    if (!vector || !readyRef.current || reducedMotion) return;
    holdAtLogo(vector, styles.isPlaying, styles.isHeld);
  }, [reducedMotion]);

  return (
    <>
      {reducedMotion ? (
        <Image
          src={POSTER_SRC}
          alt=""
          width={2880}
          height={1200}
          priority={priority}
          className={styles.fallback}
          sizes="100vw"
        />
      ) : svgMarkup ? (
        holdHover ? (
          <div
            className={`${styles.interactive} ${styles.holdHover} ${cover ? styles.cover : ""}`}
            tabIndex={0}
            onPointerEnter={startLoop}
            onPointerLeave={stopToLogo}
            onFocus={startLoop}
            onBlur={stopToLogo}
          >
            <MotionSvg
              markup={svgMarkup}
              washMarkup={washMarkup}
              vectorRef={vectorRef}
              cover={cover}
            />
          </div>
        ) : (
          <div className={`${styles.fill} ${cover ? styles.cover : ""}`}>
            <MotionSvg
              markup={svgMarkup}
              washMarkup={washMarkup}
              vectorRef={vectorRef}
              cover={cover}
            />
          </div>
        )
      ) : null}
    </>
  );
}
