"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  type TargetAndTransition,
  type TransformTemplate,
  type Transition,
} from "motion/react";
import { useRef } from "react";

/**
 * Runs a Figma Motion export on loop. Lands in the final keyframe state when
 * reduced motion is preferred. Optional `active` pauses the loop off-screen.
 */
export function FigmaLoop({
  className,
  style,
  initial,
  animate,
  transition,
  transformTemplate,
  active = true,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  transition: object;
  transformTemplate?: TransformTemplate;
  active?: boolean;
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={initial}
      animate={active ? animate : false}
      transition={transition as Transition}
      transformTemplate={transformTemplate}
    >
      {children}
    </motion.div>
  );
}

/** Convenience: pause FigmaLoop when the observed element leaves the viewport. */
export function useFigmaLoopActive<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  // `initial: true` so above-the-fold heroes don't sit on opacity-0 initials
  // while waiting for the first IntersectionObserver callback.
  const inView = useInView(ref, { amount: 0.15, initial: true });
  return { ref, active: inView };
}
