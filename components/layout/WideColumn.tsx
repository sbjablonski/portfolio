import styles from "./WideColumn.module.css";

export function WideColumn({ children }: { children: React.ReactNode }) {
  return <div className={styles.column}>{children}</div>;
}
