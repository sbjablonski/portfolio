import { archiveRows, type ArchiveRow } from "@/lib/archive/content";
import { ArchiveArtTile } from "./ArchiveArtTile";
import { ArchiveMarqueeTile } from "./ArchiveMarqueeTile";
import { ArchiveTile } from "./ArchiveTile";
import { ArchiveVideoTile } from "./ArchiveVideoTile";
import distort from "@/components/home/ScrollDistortText.module.css";
import styles from "./ArchiveGrid.module.css";

const rowClass = {
  full: styles.rowFull,
  half: styles.rowHalf,
  third: styles.rowThird,
  quarter: styles.rowQuarter,
} as const;

export function ArchiveGrid({
  rows = archiveRows,
  label = "Archive",
}: {
  rows?: readonly ArchiveRow[];
  label?: string;
} = {}) {
  return (
    <section className={styles.page} aria-label={label}>
      <div className={styles.stack}>
        {rows.map((row) => (
          <div
            className={`${styles.row} ${rowClass[row.variant]}`}
            key={row.id}
          >
            {row.tiles.map((tile) => (
              <div className={`${styles.tile} ${distort.block}`} key={tile.id}>
                {tile.art ? (
                  <ArchiveArtTile tile={tile} />
                ) : tile.video ? (
                  <ArchiveVideoTile tile={tile} />
                ) : tile.motion ? (
                  <ArchiveMarqueeTile tile={tile} />
                ) : (
                  <ArchiveTile tile={tile} variant={row.variant} />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
