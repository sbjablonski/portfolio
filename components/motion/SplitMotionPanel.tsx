"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { WideColumn } from "@/components/layout/WideColumn";
import { Reveal } from "@/components/motion/Reveal";
import { useViewportAnimationPlay } from "@/components/motion/useViewportAnimationPlay";
import type { SplitMotionManifest } from "@/lib/motion/split/types";
import styles from "./SplitMotionPanel.module.css";

const IMAGE_SIZES = "(max-width: 1280px) 100vw, 1280px";

export function SplitMotionPanel({
  manifest,
  vectorMarkup,
  vectorSrc,
  alt,
  emphasis = false,
  requireCentered = true,
  animateVector = true,
}: {
  manifest: SplitMotionManifest;
  vectorMarkup?: string;
  vectorSrc?: string;
  alt: string;
  emphasis?: boolean;
  requireCentered?: boolean;
  animateVector?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const { containerRef, active, animationResetKey } = useViewportAnimationPlay(
    emphasis,
    requireCentered,
  );
  const wasActiveRef = useRef(false);
  const [playKey, setPlayKey] = useState(0);
  const [loadedVectorMarkup, setLoadedVectorMarkup] = useState<string | null>(
    vectorMarkup ?? null,
  );

  useEffect(() => {
    if (vectorMarkup) {
      setLoadedVectorMarkup(vectorMarkup);
      return;
    }

    if (!vectorSrc) {
      setLoadedVectorMarkup(null);
      return;
    }

    let cancelled = false;

    fetch(vectorSrc, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load vector: ${response.status}`);
        }
        return response.text();
      })
      .then((markup) => {
        if (!cancelled) {
          setLoadedVectorMarkup(markup);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedVectorMarkup(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [vectorMarkup, vectorSrc]);

  useEffect(() => {
    const shouldPlay =
      animateVector && active && !reducedMotion && Boolean(loadedVectorMarkup);
    if (shouldPlay && !wasActiveRef.current) {
      setPlayKey((key) => key + 1);
    }
    wasActiveRef.current = shouldPlay;
  }, [active, animateVector, reducedMotion, loadedVectorMarkup]);

  const [vbMinX, vbMinY, vbWidth, vbHeight] = manifest.viewBox;
  const panelStyle = {
    aspectRatio: manifest.aspectRatio,
    ...(manifest.background ? { background: manifest.background } : {}),
  };

  const sortedPhotos = [...manifest.photos].sort(
    (a, b) => a.zIndex - b.zIndex,
  );

  const composite = (
    <div
      ref={containerRef}
      className={`${styles.panel}${reducedMotion ? ` ${styles.reducedMotion}` : ""}`}
      style={panelStyle}
    >
      <div
        className={styles.composite}
        style={{
          left: `${((0 - vbMinX) / vbWidth) * 100}%`,
          top: `${((0 - vbMinY) / vbHeight) * 100}%`,
          width: "100%",
          height: "100%",
        }}
      >
        {sortedPhotos.length > 0 ? (
          <div className={styles.photoLayer}>
            {sortedPhotos.map((photo) => {
              const crop = photo.crop ?? {
                objectFit: "cover" as const,
                objectPosition: "center",
              };

              return (
                <div
                  key={`${photo.src}-${photo.x}-${photo.y}`}
                  className={styles.photo}
                  style={{
                    left: `${((photo.x - vbMinX) / vbWidth) * 100}%`,
                    top: `${((photo.y - vbMinY) / vbHeight) * 100}%`,
                    width: `${(photo.width / vbWidth) * 100}%`,
                    height: `${(photo.height / vbHeight) * 100}%`,
                    zIndex: photo.zIndex + 1,
                  }}
                >
                  <Image
                    className={styles.photoImage}
                    src={photo.src}
                    alt=""
                    aria-hidden
                    fill
                    sizes={IMAGE_SIZES}
                    style={{
                      objectFit: crop.objectFit,
                      objectPosition: crop.objectPosition,
                    }}
                  />
                </div>
              );
            })}
          </div>
        ) : null}

        <div
          key={`${animationResetKey}-${playKey}`}
          className={`${styles.vectorLayer} ${styles.vector} ${
            animateVector && active && !reducedMotion ? styles.vectorPlaying : ""
          }`}
          aria-hidden
          {...(loadedVectorMarkup
            ? { dangerouslySetInnerHTML: { __html: loadedVectorMarkup } }
            : {})}
        />
      </div>
    </div>
  );

  return (
    <WideColumn>
      <Reveal emphasis={emphasis}>
        <div aria-label={alt} role="img">
          {composite}
        </div>
      </Reveal>
    </WideColumn>
  );
}
