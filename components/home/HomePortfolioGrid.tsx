import Image from "next/image";
import Link from "next/link";
import { FullBleed } from "@/components/layout/FullBleed";
import { Reveal } from "@/components/motion/Reveal";
import { homeGridCards } from "@/lib/home/content";
import styles from "./HomePortfolioGrid.module.css";

export function HomePortfolioGrid() {
  return (
    <FullBleed>
      <Reveal>
        <section className={styles.grid} aria-label="Selected work">
          {homeGridCards.map((card) => {
            const image = (
              <Image
                src={card.image}
                alt={card.label}
                fill
                className={styles.image}
                sizes="(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 33vw"
              />
            );

            if ("href" in card && card.href) {
              return (
                <Link
                  key={card.id}
                  className={styles.card}
                  href={card.href}
                  aria-label={`Open ${card.label}`}
                >
                  {image}
                </Link>
              );
            }

            return (
              <article className={styles.card} key={card.id}>
                {image}
              </article>
            );
          })}
        </section>
      </Reveal>
    </FullBleed>
  );
}
