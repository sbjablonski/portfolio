"use client";

import Image from "next/image";
import { BeallsPanelFrame } from "@/components/case-study/BeallsPanelFrame";
import { ANIMATED_PANEL_MAX_SCALE } from "@/lib/bealls/panelLayout";
import styles from "./BeallsStaticPanel.module.css";

/**
 * Static Bealls showcase panel — frame scrubs from panel width to full viewport;
 * inner image stays at full size and is clipped.
 */
export function BeallsStaticPanel({
  src,
  alt,
  width,
  height,
  aspectRatio = "1268 / 700",
  background,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio?: string;
  background?: string;
}) {
  return (
    <BeallsPanelFrame
      aspectRatio={aspectRatio}
      scaleOnScroll
      minScale={ANIMATED_PANEL_MAX_SCALE}
      maxScale={1}
      background={background}
    >
      {() => (
        <Image
          className={styles.image}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="100vw"
        />
      )}
    </BeallsPanelFrame>
  );
}
