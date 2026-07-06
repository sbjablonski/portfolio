import styles from "./ReadingColumn.module.css";

export function ReadingColumn({ children }: { children: React.ReactNode }) {
  return <div className={styles.column}>{children}</div>;
}
