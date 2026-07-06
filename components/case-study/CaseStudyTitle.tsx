import styles from "./CaseStudyTitle.module.css";

/** Typeset headline above the thesis line — the argument, not the wordmark. */
export function CaseStudyTitle({ children }: { children: React.ReactNode }) {
  return <h1 className={styles.title}>{children}</h1>;
}
