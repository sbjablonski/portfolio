"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { PanelScrollContent } from "@/components/motion/PanelScrollContent";
import { useCenterScrollReveal } from "@/components/motion/useCenterScrollReveal";
import { PANEL_MIN_SCALE } from "@/lib/bealls/panelLayout";
import styles from "./ScrollScaleShowcase.module.css";

/**
 * Full-bleed showcase mockup that scrubs from the layout guide width (754px)
 * to 100vw when centered. The frame scales; inner content stays at full size and is clipped.
 */
export function ScrollScaleShowcase({
  src,
  alt,
  width,
  height,
  designWidth = width / 2,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Figma frame width at the 1440 canvas (defaults to @2x export width / 2). */
  designWidth?: number;
}) {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const designHeight = height / 2;
  const { scale } = useCenterScrollReveal(frameRef, {
    minScale: PANEL_MIN_SCALE,
  });

  const image = (
    <Image
      className={styles.image}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="100vw"
    />
  );

  if (reducedMotion) {
    return <div className={styles.viewport}>{image}</div>;
  }

  return (
    <div className={styles.viewport}>
      <motion.div
        ref={frameRef}
        className={styles.frame}
        style={{
          aspectRatio: `${designWidth} / ${designHeight}`,
          scale,
          transformOrigin: "center center",
        }}
      >
        <PanelScrollContent frameScale={scale} frameMaxScale={1}>
          {image}
        </PanelScrollContent>
      </motion.div>
    </div>
  );
}
