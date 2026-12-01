"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BrightspeedLockup } from "@/components/brightspeed/BrightspeedLockup";
import { SaidDifferentlyBg } from "@/components/home/SaidDifferentlyBg";
import { FigmaLoop } from "@/components/motion/FigmaLoop";
import { heroGlyphs } from "@/lib/bealls/heroGlyphs";
import styles from "./LandingExpandPanelMedia.module.css";

/**
 * Brightspeed panel art — same animated lockup as the hero. Cover-fit fills the
 * panel; the logo holds until pointer/focus, then loops (hold-hover).
 */
export function LandingExpandBrightspeedMedia() {
  return (
    <div className={`${styles.frame} ${styles.brightspeedFrame}`}>
      <BrightspeedLockup
        scope="landing-panel-brightspeed"
        playback="hold-hover"
        cover
      />
    </div>
  );
}

/**
 * Said Differently panel art — WebM background plays while the pointer is over
 * the panel; logo SVGs stay composed on top (same layout as the hero).
 */
export function LandingExpandSaidDifferentlyMedia() {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`${styles.frame} ${styles.sdFrame}`}
      onPointerEnter={() => setPlaying(true)}
      onPointerLeave={() => setPlaying(false)}
    >
      <div className={styles.stage}>
        <SaidDifferentlyBg playing={playing} />
        <div className={styles.lockup}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.wordmark} ${styles.asset}`}
            src="/home/heroes/sd-wordmark.svg"
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.mark} ${styles.asset}`}
            src="/home/heroes/sd-mark.svg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Pizza Hut panel art — the full poster at one fixed size. The panel clips it:
 * closed shows the center, expanded reveals the rest.
 */
export function LandingExpandPizzaHutMedia() {
  return (
    <div className={`${styles.frame} ${styles.pizzaHutFrame}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.pizzaHutPoster}
        src="/home/landing-alt/pizza-hut-poster.png"
        alt=""
      />
    </div>
  );
}

/**
 * Bealls panel art — the case-study wordmark loop (Figma Motion glyphs on the
 * red 1440×700 hero stage). Rests on the assembled lockup; pointer enter
 * runs the loop from its start, leave returns to the lockup.
 */
export function LandingExpandBeallsMedia() {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const showGlyphs = !reducedMotion && playing;

  return (
    <div
      className={`${styles.frame} ${styles.beallsFrame}`}
      onPointerEnter={() => setPlaying(true)}
      onPointerLeave={() => setPlaying(false)}
    >
      <div className={styles.beallsStage}>
        {showGlyphs ? null : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={styles.fill}
            src="/work/bealls/hero/lockup.png"
            alt=""
          />
        )}
        {showGlyphs
          ? heroGlyphs.map((glyph) => (
            <FigmaLoop
              key={glyph.nodeId}
              className={styles.glyph}
              style={{
                inset: glyph.inset,
                ...("transformOrigin" in glyph && glyph.transformOrigin
                  ? { transformOrigin: glyph.transformOrigin }
                  : {}),
              }}
              initial={glyph.motion.initial}
              animate={glyph.motion.animate}
              transition={glyph.motion.transition}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.glyphImage}
                src={glyph.src}
                alt=""
                aria-hidden
              />
            </FigmaLoop>
            ))
          : null}
      </div>
    </div>
  );
}

/**
 * Dobel panel art — logo WebM. Paused on its first frame until pointer enter;
 * leave pauses and rewinds. Reduced motion never plays.
 */
export function LandingExpandDobelMedia() {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    if (playing) {
      void video.play().catch(() => {});
      return;
    }

    video.pause();
    video.currentTime = 0;
  }, [playing, reducedMotion]);

  return (
    <div
      className={`${styles.frame} ${styles.dobelFrame}`}
      onPointerEnter={() => setPlaying(true)}
      onPointerLeave={() => setPlaying(false)}
    >
      <video
        ref={videoRef}
        className={styles.fill}
        src="/home/landing-alt/dobel-logo.webm"
        muted
        loop
        playsInline
        preload="auto"
      />
    </div>
  );
}
