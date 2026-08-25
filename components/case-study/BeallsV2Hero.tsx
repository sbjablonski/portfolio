"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { loadCachedSvg } from "@/lib/motion/loadCachedSvg";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import styles from "./BeallsV2Hero.module.css";

const SVG_SRC = "/work/bealls/v2/hero/bealls-hero.svg";
const POSTER_SRC = "/work/bealls/hero/lockup.png";
const SVG_SCOPE = "bealls-v2-hero";

function sanitizeHeroSvg(markup: string) {
  return scopeSvgIds(markup, SVG_SCOPE);
}

/** Full-width Figma Motion hero lockup (777:7203). */
export function BeallsV2Hero() {
  const reducedMotion = useReducedMotion();
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  useEffect(() => {
    if (svgMarkup || reducedMotion) return;

    let cancelled = false;

    loadCachedSvg(SVG_SRC, sanitizeHeroSvg)
      .then((markup) => {
        if (!cancelled) setSvgMarkup(markup);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup(null);
      });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion]);

  return (
    <section
      className={styles.hero}
      role="img"
      aria-label="bealls wordmark"
    >
        {reducedMotion ? (
          <Image
            src={POSTER_SRC}
            alt="bealls wordmark on red"
            width={2880}
            height={1400}
            priority
            className={styles.fallback}
            sizes="100vw"
          />
        ) : svgMarkup ? (
          <div
            className={styles.vector}
            aria-hidden
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : null}
    </section>
  );
}
