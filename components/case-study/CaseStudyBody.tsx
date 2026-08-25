import styles from "./CaseStudyBody.module.css";
import { ReadingColumn } from "@/components/layout/ReadingColumn";
import { Reveal } from "@/components/motion/Reveal";

export function CaseStudyBody({ children }: { children: React.ReactNode }) {
  return (
    <ReadingColumn className={styles.root}>
      <Reveal>
        <p className={styles.body}>{children}</p>
      </Reveal>
    </ReadingColumn>
  );
}
