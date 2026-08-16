"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import styles from "./SaidDifferentlyHero.module.css";

const VIDEO_SRC = "/home/heroes/said-differently-bg.webm";
const POSTER_SRC = "/home/heroes/said-differently-bg.png";

/**
 * Said Differently hero background — loops the WebM while `playing`;
 * still PNG only when reduced-motion is preferred (no poster flash on load).
 */
export function SaidDifferentlyBg({ playing }: { playing: boolean }) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      void video.play().catch(() => {});
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [playing, reducedMotion]);

  return (
    <div className={styles.bg} aria-hidden>
      {reducedMotion ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.bgImage} src={POSTER_SRC} alt="" />
      ) : (
        <video
          ref={videoRef}
          className={styles.bgVideo}
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={VIDEO_SRC} type="video/webm" />
        </video>
      )}
    </div>
  );
}
