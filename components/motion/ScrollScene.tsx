"use client";

import { useRef } from "react";
import { useScroll, useReducedMotion, type MotionValue } from "motion/react";
import styles from "./ScrollScene.module.css";

/**
 * Scrubbed/pinned section: the inner viewport stays stuck while the outer
 * track scrolls, exposing progress (0 -> 1) to a render-prop child. Reserve
 * for sequences CSS scroll-driven animations can't express; with reduced
 * motion, children receive a progress value pinned to 1 (final state).
 */
export function ScrollScene({
  screens = 2,
  className,
  children,
}: {
  /** How many viewport-heights of scroll the scene occupies. */
  screens?: number;
  className?: string;
  children: (progress: MotionValue<number>, reduced: boolean) => React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={ref}
      className={className}
      style={{ height: `${screens * 100}vh` }}
    >
      <div className={styles.sticky}>
        {children(scrollYProgress, reducedMotion)}
      </div>
    </div>
  );
}
