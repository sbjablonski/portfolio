"use client";

import {
  LandingExpandBeallsMedia,
  LandingExpandBrightspeedMedia,
  LandingExpandSaidDifferentlyMedia,
} from "@/components/home/LandingExpandPanelMedia";
import {
  archiveTileHasOverlay,
  type ArchiveArt,
  type ArchiveTile as ArchiveTileData,
} from "@/lib/archive/content";
import { useArchiveOverlay } from "./ArchiveShell";
import styles from "./ArchiveTile.module.css";

const artByKey: Record<ArchiveArt, () => React.JSX.Element> = {
  brightspeed: LandingExpandBrightspeedMedia,
  "said-differently": LandingExpandSaidDifferentlyMedia,
  bealls: LandingExpandBeallsMedia,
};

/** Feature tile: hover-to-play panel art; opens its story overlay when `story` is set. */
export function ArchiveArtTile({ tile }: { tile: ArchiveTileData }) {
  const { open } = useArchiveOverlay();
  if (!tile.art) return null;
  const Art = artByKey[tile.art];

  if (!archiveTileHasOverlay(tile)) {
    return (
      <article className={styles.root} aria-label={tile.label}>
        <Art />
      </article>
    );
  }

  return (
    <button
      type="button"
      className={styles.root}
      aria-label={`Open ${tile.label}`}
      onClick={() => open(tile.id)}
    >
      <Art />
    </button>
  );
}
