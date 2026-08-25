import styles from "./CaseStudySection.module.css";

/** Vertical rhythm between major case-study blocks. */
export function CaseStudySection({ children }: { children: React.ReactNode }) {
  return (
    <section className={styles.section} data-case-study-section>
      {children}
    </section>
  );
}
