import { FullBleed } from "@/components/layout/FullBleed";
import { Reveal } from "@/components/motion/Reveal";
import { homeClientColumns } from "@/lib/home/content";
import styles from "./HomeClients.module.css";

export function HomeClients() {
  return (
    <FullBleed>
      <section className={styles.clients} aria-label="Clients">
        <Reveal className={styles.inner}>
          {homeClientColumns.map((column, i) => (
            <ul className={styles.column} key={i}>
              {column.map((name) => (
                <li className={styles.item} key={name}>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </Reveal>
      </section>
    </FullBleed>
  );
}
