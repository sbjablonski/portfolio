"use client";

import Image from "next/image";
import { BEALLS_V2_COPY, type BeallsV2CopyKey } from "@/lib/bealls/v2/copy";
import styles from "./BeallsV2FrameShell.module.css";

export function BeallsV2Copy({
  copyKey,
  variant = "mid",
}: {
  copyKey: BeallsV2CopyKey;
  variant?:
    | "top"
    | "mid"
    | "bottom"
    | "overview"
    | "introPrimary"
    | "introSecondary"
    | "introStack"
    | "panelCaption"
    | "carouselCaption";
}) {
  const variantClass =
    variant === "top" || variant === "introPrimary"
      ? styles.copyIntroPrimary
      : variant === "introSecondary"
        ? styles.copyIntroSecondary
        : variant === "introStack"
          ? styles.copyIntroStack
        : variant === "panelCaption"
          ? styles.copyPanelCaption
          : variant === "carouselCaption"
            ? styles.copyCarouselCaption
          : variant === "bottom"
            ? styles.copyBottom
            : variant === "overview"
              ? styles.copyOverview
              : styles.copyMid;

  return (
    <p className={`${styles.copy} ${variantClass}`}>{BEALLS_V2_COPY[copyKey]}</p>
  );
}

export function BeallsV2Mockup({
  src,
  alt,
  width,
  height,
  framed = false,
  bleed = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  framed?: boolean;
  bleed?: boolean;
}) {
  const className = [
    styles.mockup,
    bleed ? styles.mockupBleed : "",
    framed && !bleed ? styles.mockupFramed : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <Image
        className={styles.mockupImage}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={bleed ? "100vw" : "(max-width: 1440px) 92vw, 1320px"}
        draggable={false}
      />
    </div>
  );
}
