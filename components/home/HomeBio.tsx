import { FullBleed } from "@/components/layout/FullBleed";
import { Reveal } from "@/components/motion/Reveal";
import { homeBio } from "@/lib/home/content";
import styles from "./HomeBio.module.css";

export function HomeBio() {
  return (
    <FullBleed>
      <section className={styles.bio} aria-label="About">
        <Reveal emphasis className={styles.inner}>
          <p className={styles.copy}>{homeBio}</p>
        </Reveal>
      </section>
    </FullBleed>
  );
}
