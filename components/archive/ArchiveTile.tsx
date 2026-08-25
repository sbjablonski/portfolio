"use client";

import Image from "next/image";
import {
  archiveTileHasOverlay,
  type ArchiveTile as ArchiveTileData,
} from "@/lib/archive/content";
import { useArchiveOverlay } from "./ArchiveShell";
import styles from "./ArchiveTile.module.css";

const sizesByVariant = {
  full: "100vw",
  half: "(max-width: 768px) 100vw, 50vw",
  third: "(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 33vw",
  quarter: "(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 25vw",
} as const;

export function ArchiveTile({
  tile,
  variant,
}: {
  tile: ArchiveTileData;
  variant: keyof typeof sizesByVariant;
}) {
  const { open } = useArchiveOverlay();
  const clickable = archiveTileHasOverlay(tile);
  const image = (
    <Image
      src={tile.image}
      alt={tile.label}
      fill
      className={styles.image}
      sizes={sizesByVariant[variant]}
    />
  );

  if (!clickable) {
    return <article className={styles.root}>{image}</article>;
  }

  return (
    <button
      type="button"
      className={styles.root}
      aria-label={`Open ${tile.label}`}
      onClick={() => open(tile.id)}
    >
      {image}
    </button>
  );
}
