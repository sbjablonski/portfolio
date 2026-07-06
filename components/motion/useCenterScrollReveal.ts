"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView, useMotionValue, useReducedMotion } from "motion/react";
import {
  CENTER_REVEAL,
  centerProgress,
  easeInOutSine,
} from "@/components/motion/centerRevealMotion";

/**
 * Maps scroll position to panel scale and content opacity as the panel centers.
 * Apply `scale` to the frame; apply `opacity` to inner content only.
 */
export function useCenterScrollReveal(
  ref: RefObject<HTMLElement | null>,
  {
    centerTolerance = CENTER_REVEAL.centerTolerance,
    inViewAmount = CENTER_REVEAL.inViewAmount,
    minScale = CENTER_REVEAL.minScale,
    maxScale = 1,
    scaleRange = CENTER_REVEAL.scaleRange,
    scaleHang = CENTER_REVEAL.scaleHang,
  }: {
    centerTolerance?: number;
    inViewAmount?: number;
    minScale?: number;
    maxScale?: number;
    scaleRange?: number;
    scaleHang?: number;
  } = {},
) {
  const reducedMotion = useReducedMotion();
  const scale = useMotionValue(reducedMotion ? maxScale : minScale);
  const opacity = useMotionValue(reducedMotion ? 1 : 0);
  const [centered, setCentered] = useState(false);
  const inView = useInView(ref, { amount: inViewAmount });

  useEffect(() => {
    if (reducedMotion) {
      scale.set(maxScale);
      opacity.set(1);
      setCentered(true);
      return;
    }

    const sync = () => {
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const visible = rect.bottom > 0 && rect.top < viewHeight;

      if (!visible) {
        scale.set(minScale);
        opacity.set(0);
        setCentered(false);
        return;
      }

      const progress = centerProgress(rect, viewHeight, scaleRange, scaleHang);
      const eased = easeInOutSine(progress);
      scale.set(minScale + (maxScale - minScale) * eased);
      opacity.set(eased);

      const viewCenter = viewHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const nowCentered =
        Math.abs(elementCenter - viewCenter) <= viewHeight * centerTolerance;
      setCentered((prev) => (prev === nowCentered ? prev : nowCentered));
    };

    const observer = new IntersectionObserver(sync, {
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    const element = ref.current;
    if (element) observer.observe(element);

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [ref, reducedMotion, minScale, maxScale, scaleRange, scaleHang, centerTolerance, scale, opacity]);

  return { scale, opacity, centered, inView };
}
