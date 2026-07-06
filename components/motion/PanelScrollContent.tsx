"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import styles from "./PanelScrollContent.module.css";

/**
 * Panel media with optional scroll-scrubbed fade and inverse scale so content
 * stays at its max-reveal size while the outer frame scales and clips it.
 */
export function PanelScrollContent({
  opacity,
  frameScale,
  frameMaxScale = 1,
  children,
}: {
  opacity?: MotionValue<number>;
  frameScale?: MotionValue<number>;
  frameMaxScale?: number;
  children: React.ReactNode;
}) {
  const staticFrameScale = useMotionValue(frameMaxScale);
  const scaleSource = frameScale ?? staticFrameScale;
  const contentScale = useTransform(scaleSource, (scale) =>
    frameScale ? frameMaxScale / scale : 1,
  );

  return (
    <motion.div
      className={styles.content}
      style={{
        opacity,
        scale: frameScale ? contentScale : undefined,
        transformOrigin: "center center",
      }}
    >
      {children}
    </motion.div>
  );
}
