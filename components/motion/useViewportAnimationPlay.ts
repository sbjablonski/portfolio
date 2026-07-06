"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useCenteredInView } from "@/components/motion/useCenteredInView";
import { CENTER_REVEAL } from "@/components/motion/centerRevealMotion";

function isFullyOutsideViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom <= 0 || rect.top >= window.innerHeight;
}

/**
 * Play CSS/SVG animations once when centered in view; reset after full exit
 * so scroll-back replays — mirrors ShowcaseVideo MP4 behavior.
 */
export function useViewportAnimationPlay(
  emphasis = false,
  requireCentered = true,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasBeenVisibleRef = useRef(false);
  const contentInView = useInView(containerRef, {
    amount: CENTER_REVEAL.inViewAmount,
  });
  const centered = useCenteredInView(
    containerRef,
    CENTER_REVEAL.centerTolerance,
  );
  const [animationResetKey, setAnimationResetKey] = useState(0);

  const active = requireCentered ? centered : contentInView;

  useEffect(() => {
    if (contentInView) {
      hasBeenVisibleRef.current = true;
    }
  }, [contentInView]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const fadeMs =
      (CENTER_REVEAL.exitDelay +
        (emphasis ? 0.8 : CENTER_REVEAL.duration)) *
      1000;

    let resetTimer: number | undefined;

    const scheduleReset = () => {
      if (!hasBeenVisibleRef.current || resetTimer !== undefined) return;

      resetTimer = window.setTimeout(() => {
        resetTimer = undefined;
        const current = containerRef.current;
        if (!current || !hasBeenVisibleRef.current) return;
        if (!isFullyOutsideViewport(current)) return;

        hasBeenVisibleRef.current = false;
        setAnimationResetKey((key) => key + 1);
      }, fadeMs);
    };

    const cancelReset = () => {
      if (resetTimer === undefined) return;
      window.clearTimeout(resetTimer);
      resetTimer = undefined;
    };

    const onScroll = () => {
      if (isFullyOutsideViewport(element)) {
        scheduleReset();
        return;
      }

      cancelReset();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelReset();
    };
  }, [emphasis]);

  return {
    containerRef,
    active,
    animationResetKey,
    contentInView,
  };
}
