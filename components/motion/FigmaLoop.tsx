"use client";

import { motion, useReducedMotion, type TargetAndTransition, type Transition } from "motion/react";

/**
 * Runs a Figma Motion export on loop. Lands in the final keyframe state when
 * reduced motion is preferred.
 */
export function FigmaLoop({
  className,
  style,
  initial,
  animate,
  transition,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  transition: object;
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
      animate={animate}
      transition={transition as Transition}
    >
      {children}
    </motion.div>
  );
}
