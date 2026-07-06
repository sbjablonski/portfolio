"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PanelScrollContent } from "@/components/motion/PanelScrollContent";
import { useCenterScrollReveal } from "@/components/motion/useCenterScrollReveal";
import {
  ANIMATED_PANEL_MAX_SCALE,
  PANEL_MIN_SCALE,
} from "@/lib/bealls/panelLayout";
import styles from "./BeallsPanelFrame.module.css";

/**
 * Full-bleed panel scales from layout guide width to panel frame width on scroll;
 * inner content stays at max-reveal size and is clipped by the frame.
 */
export function BeallsPanelFrame({
  background,
  aspectRatio = "1268 / 700",
  scaleOnScroll = false,
  fadeOnScroll = true,
  minScale = PANEL_MIN_SCALE,
  maxScale = ANIMATED_PANEL_MAX_SCALE,
  children,
}: {
  background?: string;
  aspectRatio?: string;
  scaleOnScroll?: boolean;
  /** Scroll-scrubbed opacity on inner content — off when the frame has no fill. */
  fadeOnScroll?: boolean;
  /** Scale at scroll start — defaults to layout guide width. */
  minScale?: number;
  /** Scale at full scroll reveal — panel frame width or 1 (full viewport). */
  maxScale?: number;
  children: (props: {
    centered: boolean;
    videoResetKey: number;
  }) => ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [videoResetKey, setVideoResetKey] = useState(0);
  const { scale, opacity, centered, inView } = useCenterScrollReveal(panelRef, {
    minScale: scaleOnScroll ? minScale : PANEL_MIN_SCALE,
    maxScale: scaleOnScroll ? maxScale : ANIMATED_PANEL_MAX_SCALE,
  });

  useEffect(() => {
    if (!inView) {
      setVideoResetKey((key) => key + 1);
    }
  }, [inView]);

  const baseStyle = {
    aspectRatio,
    ...(background ? { background } : {}),
  };

  const scrollContent = fadeOnScroll ? (
    <PanelScrollContent opacity={opacity}>
      {children({ centered, videoResetKey })}
    </PanelScrollContent>
  ) : (
    children({ centered, videoResetKey })
  );

  const scalingContent = fadeOnScroll ? (
    <PanelScrollContent
      opacity={opacity}
      frameScale={scale}
      frameMaxScale={maxScale}
    >
      {children({ centered, videoResetKey })}
    </PanelScrollContent>
  ) : (
    <PanelScrollContent frameScale={scale} frameMaxScale={maxScale}>
      {children({ centered, videoResetKey })}
    </PanelScrollContent>
  );

  const restingScale = scaleOnScroll ? maxScale : ANIMATED_PANEL_MAX_SCALE;

  if (reducedMotion) {
    return (
      <div className={styles.viewport}>
        <div
          className={styles.panel}
          style={{
            ...baseStyle,
            transform: `scale(${restingScale})`,
            transformOrigin: "center center",
          }}
        >
          {children({ centered: true, videoResetKey })}
        </div>
      </div>
    );
  }

  if (!scaleOnScroll) {
    return (
      <div className={styles.viewport}>
        <motion.div
          ref={panelRef}
          className={styles.panel}
          style={{
            ...baseStyle,
            scale: ANIMATED_PANEL_MAX_SCALE,
            transformOrigin: "center center",
          }}
        >
          {scrollContent}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.viewport}>
      <motion.div
        ref={panelRef}
        className={styles.panel}
        style={{ ...baseStyle, scale, transformOrigin: "center center" }}
      >
        {scalingContent}
      </motion.div>
    </div>
  );
}
