import Image from "next/image";
import { FullBleed } from "@/components/layout/FullBleed";
import { Reveal } from "@/components/motion/Reveal";
import { homeGridCards } from "@/lib/home/content";
import styles from "./HomePortfolioGrid.module.css";

export function HomePortfolioGrid() {
  return (
    <FullBleed>
      <Reveal>
        <section className={styles.grid} aria-label="Selected work">
          {homeGridCards.map((card) => (
            <article className={styles.card} key={card.id}>
              <Image
                src={card.image}
                alt={card.label}
                fill
                className={styles.image}
                sizes="(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 33vw"
              />
            </article>
          ))}
        </section>
      </Reveal>
    </FullBleed>
  );
}
