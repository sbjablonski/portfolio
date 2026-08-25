"use client";

import { useEffect, useState } from "react";
import { loadCachedSvg } from "@/lib/motion/loadCachedSvg";
import { BEALLS_V2_COPY } from "@/lib/bealls/v2/copy";
import { sanitizeBrandArchSvg } from "@/lib/bealls/v2/sanitizeBrandArchSvg";
import styles from "./BeallsV2BrandArchPanel.module.css";

const SVG_SRC = "/work/bealls/v2/panels/04-brand-architecture.svg?v=885-41505";

/** Brand architecture logo row — Figma 885:41504 / 885:41505. */
export function BeallsV2BrandArchPanel({
  captionKey = "brand-architecture",
}: {
  captionKey?: keyof typeof BEALLS_V2_COPY;
}) {
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  useEffect(() => {
    if (svgMarkup) return;

    let cancelled = false;

    loadCachedSvg(SVG_SRC, sanitizeBrandArchSvg)
      .then((markup) => {
        if (!cancelled) setSvgMarkup(markup);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup(null);
      });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup]);

  return (
    <div className={styles.panel}>
      <div
        className={styles.logos}
        role="img"
        aria-label="Bealls Inc., Bealls, Bealls Florida, and Home Centric brand logos"
      >
        {svgMarkup ? (
          <div
            className={styles.logosSvg}
            aria-hidden
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : null}
      </div>
      <p className={styles.caption}>{BEALLS_V2_COPY[captionKey]}</p>
    </div>
  );
}
