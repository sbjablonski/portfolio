"use client";

import { useEffect, useRef } from "react";
import styles from "./ViewportVideo.module.css";

/**
 * Starts playback when `active` (centered) and runs to completion even if
 * `active` becomes false mid-play. Resets when `resetKey` increments.
 */
export function ViewportVideo({
  src,
  ariaLabel,
  active,
  resetKey,
  videoClassName,
}: {
  src: string;
  ariaLabel: string;
  active: boolean;
  resetKey: number;
  videoClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasEndedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onEnded = () => {
      hasEndedRef.current = true;
    };

    video.addEventListener("ended", onEnded);
    return () => video.removeEventListener("ended", onEnded);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (active && !hasEndedRef.current) {
      void video.play().catch(() => {});
    }
  }, [active]);

  useEffect(() => {
    if (resetKey === 0) return;

    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;
    hasEndedRef.current = false;
  }, [resetKey]);

  return (
    <div className={styles.container}>
      <video
        ref={videoRef}
        className={videoClassName ?? styles.video}
        muted
        playsInline
        preload="none"
        aria-label={ariaLabel}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
