import type { ReactNode } from "react";
import styles from "./BeallsScrollAnchor.module.css";

/** Marks a scroll-mode beat that maps 1:1 to a V2 frame id. */
export function BeallsScrollAnchor({
  frameId,
  children,
}: {
  frameId: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.anchor} data-bealls-frame={frameId}>
      {children}
    </div>
  );
}
