import styles from "./CaseStudyHero.module.css";

/**
 * Full-bleed brand panel at the top of a case study. The client's own color
 * arrives via the `background` prop (client brand colors are content, not
 * tokens); the children carry the wordmark or hero artwork.
 */
export function CaseStudyHero({
  background,
  label,
  children,
}: {
  background: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={styles.hero}
      style={{ background }}
      role="img"
      aria-label={label}
    >
      {children}
    </section>
  );
}
