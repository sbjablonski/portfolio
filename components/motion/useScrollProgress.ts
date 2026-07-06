"use client";

import { useRef } from "react";
import { useScroll, type MotionValue } from "motion/react";

/**
 * Scroll-linked progress (0 -> 1) for the referenced element as it crosses
 * the viewport. Attach the returned ref to the tracked element and map
 * `progress` with useTransform.
 */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>(
  offset: [string, string] = ["start end", "end start"],
): { ref: React.RefObject<T | null>; progress: MotionValue<number> } {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as never,
  });
  return { ref, progress: scrollYProgress };
}
