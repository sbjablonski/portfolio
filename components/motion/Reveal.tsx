"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * Reveal-on-enter wrapper. Keyframe values (offset, duration, easing) come
 * from Figma Motion exports; the scroll trigger (whileInView) is wired here.
 * Use `emphasis` for the hero/lead element of a section; leave it off so
 * supporting tiles settle in quietly — motion should create hierarchy.
 */
export function Reveal({
  children,
  emphasis = false,
  delay = 0,
  y = 24,
  duration,
  once = true,
  className,
}: {
  children: React.ReactNode;
  emphasis?: boolean;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, y: emphasis ? y * 2 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: duration ?? (emphasis ? 0.8 : 0.5),
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}
