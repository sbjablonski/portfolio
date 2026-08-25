"use client";

import Image from "next/image";
import type { ArchiveTile } from "@/lib/archive/content";
import { useArchiveOverlay } from "./ArchiveShell";
import styles from "./ArchiveMarqueeTile.module.css";

const BOX_COPIES = 10;
const BAG_COPIES = 6;
const BAG_STEP_CQH = 177.795 / 253.946;
const BAG_START_CQH = -63.96 / 253.946;

export function ArchiveMarqueeTile({ tile }: { tile: ArchiveTile }) {
  const { open } = useArchiveOverlay();
  const marqueeSrc = tile.marqueeSrc;
  if (!marqueeSrc || !tile.motion) return null;

  return (
    <button
      type="button"
      className={styles.root}
      style={tile.background ? { background: tile.background } : undefined}
      aria-label={`Open ${tile.label}`}
      onClick={() => open(tile.id)}
    >
      <Image
        src={tile.image}
        alt=""
        fill
        className={styles.poster}
        sizes="(max-width: 768px) 100vw, 50vw"
        aria-hidden
      />
      <div className={styles.marquee} aria-hidden>
        {tile.motion === "divvy" ? (
          <DivvyMarquee src={marqueeSrc} />
        ) : (
          <KingsRoadMarquee src={marqueeSrc} />
        )}
      </div>
    </button>
  );
}

function DivvyMarquee({ src }: { src: string }) {
  return (
    <>
      <div className={`${styles.strip} ${styles.stripRight} ${styles.divvyTop}`}>
        <BoxRow src={src} row="top" />
      </div>
      <div className={`${styles.strip} ${styles.stripLeft} ${styles.divvyMid}`}>
        <BoxRow src={src} row="mid" />
      </div>
      <div
        className={`${styles.strip} ${styles.stripRight} ${styles.divvyBottom}`}
      >
        <BoxRow src={src} row="bottom" />
      </div>
    </>
  );
}

function BoxRow({ src, row }: { src: string; row: string }) {
  return (
    <>
      {Array.from({ length: BOX_COPIES }, (_, index) => (
        <img
          className={styles.box}
          src={src}
          alt=""
          key={`${row}-${index}`}
          draggable={false}
        />
      ))}
    </>
  );
}

function KingsRoadMarquee({ src }: { src: string }) {
  return (
    <div className={`${styles.strip} ${styles.stripUp}`}>
      {Array.from({ length: BAG_COPIES }, (_, index) => (
        <img
          className={styles.bag}
          src={src}
          alt=""
          key={index}
          draggable={false}
          style={{
            top: `calc(${(BAG_START_CQH + index * BAG_STEP_CQH) * 100}cqh)`,
          }}
        />
      ))}
    </div>
  );
}
