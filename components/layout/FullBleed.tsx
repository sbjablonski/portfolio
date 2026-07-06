import styles from "./FullBleed.module.css";

export function FullBleed({ children }: { children: React.ReactNode }) {
  return <div className={styles.bleed}>{children}</div>;
}
