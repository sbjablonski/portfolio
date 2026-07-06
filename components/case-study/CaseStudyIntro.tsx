import styles from "./CaseStudyIntro.module.css";
import { MetaRow, type CaseStudyMeta } from "./MetaRow";

/**
 * The intro block under the hero: one typeset description and meta row on the
 * 752px thesis column, matching the Figma "Case Study Description" frame.
 */
export function CaseStudyIntro({
  description,
  meta,
}: {
  description: React.ReactNode;
  meta: CaseStudyMeta;
}) {
  return (
    <div className={styles.intro}>
      <div className={styles.descriptionBlock}>
        <p className={styles.description}>{description}</p>
        <MetaRow {...meta} />
      </div>
    </div>
  );
}
