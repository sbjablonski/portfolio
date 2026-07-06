"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";

export type FigmaMotionPreset = {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  transition: object;
};

type MotionRegistry = Record<string, FigmaMotionPreset | `reuse:${string}`>;

function resolvePreset(
  registry: MotionRegistry,
  nodeId: string,
): FigmaMotionPreset | undefined {
  const entry = registry[nodeId];
  if (!entry) return undefined;
  if (typeof entry === "string") {
    const reuseId = entry.replace("reuse:", "");
    const reused = registry[reuseId];
    return typeof reused === "object" ? reused : undefined;
  }
  return entry;
}

/**
 * Applies Figma Motion export to a positioned node, keyed by Figma node id.
 * Static fallback when reduced motion is preferred or no preset exists.
 */
export function FigmaAnimatedNode({
  nodeId,
  registry,
  className,
  style,
  children,
}: {
  nodeId: string;
  registry: MotionRegistry;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const preset = resolvePreset(registry, nodeId);

  if (reducedMotion || !preset) {
    return (
      <div className={className} style={style} data-node-id={nodeId}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      data-node-id={nodeId}
      initial={preset.initial}
      animate={preset.animate}
      transition={preset.transition}
    >
      {children}
    </motion.div>
  );
}
