"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { ArchiveTile } from "@/lib/archive/content";
import tileStyles from "./ArchiveTile.module.css";
import styles from "./ArchiveVideoTile.module.css";

/** Non-clickable WebM tile: plays on pointer hover, poster at rest. */
export function ArchiveVideoTile({ tile }: { tile: ArchiveTile }) {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || !tile.video) return;

    if (playing) {
      void video.play().catch(() => {});
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [playing, reducedMotion, tile.video]);

  if (!tile.video) return null;

  return (
    <article
      className={tileStyles.root}
      onPointerEnter={() => setPlaying(true)}
      onPointerLeave={() => setPlaying(false)}
    >
      <video
        ref={videoRef}
        className={styles.video}
        src={tile.video}
        poster={tile.image}
        aria-label={tile.label}
        muted
        loop
        playsInline
        preload="auto"
      />
    </article>
  );
}
