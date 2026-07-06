"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { FullBleed } from "@/components/layout/FullBleed";
import { FigmaLoop } from "@/components/motion/FigmaLoop";
import { BEALLS_HERO, heroGlyphs } from "@/lib/bealls/heroGlyphs";
import styles from "./BeallsHero.module.css";

/**
 * Hero wordmark loop from Figma (154:14772). Structure and inset positions
 * come from get_design_context; keyframes from get_motion_context.
 */
export function BeallsHero() {
  const reducedMotion = useReducedMotion();

  return (
    <FullBleed>
      <section
        className={styles.hero}
        style={{ background: BEALLS_HERO.background }}
        role="img"
        aria-label="bealls wordmark"
      >
        {reducedMotion ? (
          <Image
            src="/work/bealls/hero/lockup.png"
            alt="bealls wordmark on red"
            width={2880}
            height={1400}
            priority
            className={styles.fallback}
            sizes="100vw"
          />
        ) : (
          heroGlyphs.map((glyph) => (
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
                <Image
                  src={glyph.src}
                  alt=""
                  width={glyph.width}
                  height={glyph.height}
                  priority
                  className={styles.glyphImage}
                  aria-hidden
                />
              </FigmaLoop>
            ))
        )}
      </section>
    </FullBleed>
  );
}
