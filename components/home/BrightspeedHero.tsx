"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { BrightspeedLockup } from "@/components/brightspeed/BrightspeedLockup";
import styles from "./BrightspeedHero.module.css";

/**
 * Brightspeed landing card — Figma 1085:2741. Desktop scrubs from cols 3–10
 * to a full-width 1440×600 band (same as the other landing heroes). The
 * lockup stays 1440×600 and is clipped; tablet and below skip the resize.
 */
export function BrightspeedHero() {
  const reducedMotion = useReducedMotion();

  return (
    <Link
      className={reducedMotion ? styles.reduced : styles.card}
      href="/work/brightspeed"
      aria-label="Brightspeed"
    >
      <section id="home-hero-brightspeed" className={styles.hero}>
        <div className={styles.media} aria-hidden>
          <div className={styles.shot}>
            <BrightspeedLockup
              scope="brightspeed-hero"
              playback="hold-hover"
              priority
            />
          </div>
        </div>
      </section>
    </Link>
  );
}
