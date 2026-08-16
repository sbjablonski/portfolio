"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useReducedMotion } from "motion/react";
import { FullBleed } from "@/components/layout/FullBleed";
import { SaidDifferentlyBg } from "@/components/home/SaidDifferentlyBg";
import styles from "./SaidDifferentlyHero.module.css";

/**
 * Said Differently landing hero (629:1504) — WebM background plays on hover/
 * focus; logo SVGs composed in a 1440×600 stage.
 */
export function SaidDifferentlyHero({ href }: { href?: string }) {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  const start = useCallback(() => {
    if (reducedMotion) return;
    setPlaying(true);
  }, [reducedMotion]);

  const stop = useCallback(() => {
    setPlaying(false);
  }, []);

  const media = (
    <section
      id="home-hero-said-differently"
      className={styles.hero}
      role="img"
      aria-label="Said Differently"
      tabIndex={reducedMotion ? undefined : 0}
      onPointerEnter={start}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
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
    </section>
  );

  return (
    <FullBleed>
      {href ? (
        <Link className={styles.link} href={href}>
          {media}
        </Link>
      ) : (
        media
      )}
    </FullBleed>
  );
}
