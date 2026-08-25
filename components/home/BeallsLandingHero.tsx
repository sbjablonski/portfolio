"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { FullBleed } from "@/components/layout/FullBleed";
import {
  BEALLS_LANDING_HERO,
  beallsLandingClips,
  beallsLandingFlash,
  beallsLandingNow,
  beallsLandingPhotos,
  beallsLandingWordmark,
  type Box,
  type Layer,
} from "@/lib/home/beallsLandingHero";
import styles from "./BeallsLandingHero.module.css";

function boxStyle(box: Box, zIndex?: number): CSSProperties {
  return {
    left: box.left,
    top: box.top,
    width: box.width,
    height: box.height,
    zIndex,
  };
}

function relativeTo(box: Box, origin: Box): Box {
  return {
    left: box.left - origin.left,
    top: box.top - origin.top,
    width: box.width,
    height: box.height,
  };
}

function LayerImg({ src }: { src: string }) {
  return (
    // Figma SVG/PNG exports — next/image is for optimized raster only.
    // eslint-disable-next-line @next/next/no-img-element
    <img className={styles.layerImg} src={src} alt="" aria-hidden />
  );
}

function SvgLayer({ src, box, zIndex }: Layer) {
  return (
    <div className={styles.layer} style={boxStyle(box, zIndex)}>
      <LayerImg src={src} />
    </div>
  );
}

function PhotoLayer({
  src,
  box,
  rotate,
  mask,
  mask2,
  maskSize,
  maskPosition,
  zIndex,
}: Layer) {
  const maskImage = [mask, mask2]
    .filter(Boolean)
    .map((url) => `url("${url}")`)
    .join(", ");

  return (
    <div
      className={styles.layer}
      style={{
        ...boxStyle(box, zIndex),
        ...(maskImage
          ? {
              maskImage,
              WebkitMaskImage: maskImage,
              maskSize: maskSize ?? "100% 100%",
              WebkitMaskSize: maskSize ?? "100% 100%",
              maskPosition: maskPosition ?? "0 0",
              WebkitMaskPosition: maskPosition ?? "0 0",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskComposite: mask2 ? "intersect" : undefined,
              WebkitMaskComposite: mask2 ? "source-in" : undefined,
            }
          : {}),
      }}
    >
      {rotate === 180 ? (
        <div className={styles.photoRotate}>
          <div className={styles.photoRotateInner}>
            <LayerImg src={src} />
          </div>
        </div>
      ) : (
        <LayerImg src={src} />
      )}
    </div>
  );
}

/**
 * Landing Bealls hero — Figma Case Study Hero 3 (629:1528).
 * Renders in a fixed 1440×600 stage scaled to the viewport so Figma boxes match.
 */
export function BeallsLandingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [tigerPhoto, framePhoto, dressPhoto] = beallsLandingPhotos;

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const syncScale = () => {
      const scale = hero.clientWidth / BEALLS_LANDING_HERO.width;
      hero.style.setProperty("--bealls-hero-scale", String(scale));
    };

    syncScale();
    const observer = new ResizeObserver(syncScale);
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <FullBleed>
      <Link className={styles.link} href={BEALLS_LANDING_HERO.href}>
        <section
          ref={heroRef}
          className={styles.hero}
          style={{ background: BEALLS_LANDING_HERO.background }}
          role="img"
          aria-label="bealls"
        >
          <div className={styles.stage}>
            <div
              className={styles.clip}
              style={boxStyle(beallsLandingClips.tiger, 1)}
            >
              <PhotoLayer
                {...tigerPhoto}
                box={relativeTo(tigerPhoto.box, beallsLandingClips.tiger)}
              />
            </div>
            <div
              className={styles.clip}
              style={boxStyle(beallsLandingClips.photo, 2)}
            >
              <PhotoLayer
                {...framePhoto}
                box={relativeTo(framePhoto.box, beallsLandingClips.photo)}
              />
              <PhotoLayer
                {...dressPhoto}
                box={relativeTo(dressPhoto.box, beallsLandingClips.photo)}
              />
            </div>
            {beallsLandingNow.map((layer) => (
              <SvgLayer
                key={`${layer.src}-${layer.box.left}-${layer.box.top}`}
                {...layer}
              />
            ))}
            {beallsLandingFlash.map((layer) => (
              <SvgLayer
                key={`${layer.src}-${layer.box.left}-${layer.box.top}`}
                {...layer}
              />
            ))}
            {beallsLandingWordmark.map((layer) => (
              <SvgLayer
                key={`${layer.src}-${layer.box.left}-${layer.box.top}`}
                {...layer}
              />
            ))}
          </div>
        </section>
      </Link>
    </FullBleed>
  );
}
