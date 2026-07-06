"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { WideColumn } from "@/components/layout/WideColumn";
import { Reveal } from "@/components/motion/Reveal";
import { useCenteredInView } from "@/components/motion/useCenteredInView";
import {
  CENTER_REVEAL,
  showcaseFadeTransition,
} from "@/components/motion/centerRevealMotion";
import { ViewportVideo } from "@/components/motion/ViewportVideo";
import styles from "./ShowcaseVideo.module.css";

function isFullyOutsideViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom <= 0 || rect.top >= window.innerHeight;
}

/**
 * Wide-column showcase MP4 — the full panel reveals with `<Reveal>`; inner
 * content fades out on scroll-away while the panel fill stays opaque; video
 * plays when centered and resets after full viewport exit.
 */
export function ShowcaseVideo({
  src,
  poster,
  alt,
  width,
  height,
  emphasis = false,
  background,
  aspectRatio = "1268 / 700",
}: {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  emphasis?: boolean;
  background?: string;
  aspectRatio?: string;
}) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasBeenVisibleRef = useRef(false);
  const contentInView = useInView(containerRef, {
    amount: CENTER_REVEAL.inViewAmount,
  });
  const centered = useCenteredInView(
    containerRef,
    CENTER_REVEAL.centerTolerance,
  );
  const [videoResetKey, setVideoResetKey] = useState(0);

  useEffect(() => {
    if (contentInView) {
      hasBeenVisibleRef.current = true;
    }
  }, [contentInView]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const fadeMs =
      (CENTER_REVEAL.exitDelay +
        (emphasis ? 0.8 : CENTER_REVEAL.duration)) *
      1000;

    let resetTimer: number | undefined;

    const scheduleReset = () => {
      if (!hasBeenVisibleRef.current || resetTimer !== undefined) return;

      resetTimer = window.setTimeout(() => {
        resetTimer = undefined;
        const current = containerRef.current;
        if (!current || !hasBeenVisibleRef.current) return;
        if (!isFullyOutsideViewport(current)) return;

        hasBeenVisibleRef.current = false;
        setVideoResetKey((key) => key + 1);
      }, fadeMs);
    };

    const cancelReset = () => {
      if (resetTimer === undefined) return;
      window.clearTimeout(resetTimer);
      resetTimer = undefined;
    };

    const onScroll = () => {
      if (isFullyOutsideViewport(element)) {
        scheduleReset();
        return;
      }

      cancelReset();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelReset();
    };
  }, [emphasis]);

  const media = reducedMotion ? (
    <Image
      className={styles.media}
      src={poster}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 1280px) 100vw, 1280px"
    />
  ) : (
    <ViewportVideo
      src={src}
      ariaLabel={alt}
      active={centered}
      resetKey={videoResetKey}
      videoClassName={styles.media}
    />
  );

  const panelStyle = {
    aspectRatio,
    ...(background ? { background } : {}),
  };
  const contentTransition = showcaseFadeTransition(contentInView, emphasis);

  const panel = (
    <div ref={containerRef} className={styles.panel} style={panelStyle}>
      {reducedMotion ? (
        <div className={styles.content}>{media}</div>
      ) : (
        <motion.div
          className={styles.content}
          initial={{ opacity: 0 }}
          animate={{ opacity: contentInView ? 1 : 0 }}
          transition={contentTransition}
        >
          {media}
        </motion.div>
      )}
    </div>
  );

  return (
    <WideColumn>
      {reducedMotion ? panel : <Reveal emphasis={emphasis}>{panel}</Reveal>}
    </WideColumn>
  );
}
