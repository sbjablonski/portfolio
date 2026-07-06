import styles from "./ThesisLine.module.css";

/** The one-paragraph argument that sits between the title and the meta row. */
export function ThesisLine({ children }: { children: React.ReactNode }) {
  return <p className={styles.thesis}>{children}</p>;
}
