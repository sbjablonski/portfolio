import { archiveRows } from "@/lib/archive/content";
import { ArchiveMarqueeTile } from "./ArchiveMarqueeTile";
import { ArchiveTile } from "./ArchiveTile";
import styles from "./ArchiveGrid.module.css";

const rowClass = {
  full: styles.rowFull,
  half: styles.rowHalf,
  third: styles.rowThird,
  quarter: styles.rowQuarter,
} as const;

export function ArchiveGrid() {
  return (
    <section className={styles.page} aria-label="Archive">
      <div className={styles.stack}>
        {archiveRows.map((row) => (
          <div
            className={`${styles.row} ${rowClass[row.variant]}`}
            key={row.id}
          >
            {row.tiles.map((tile) => (
              <div className={styles.tile} key={tile.id}>
                {tile.motion ? (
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
