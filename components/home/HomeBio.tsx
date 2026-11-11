import type { CSSProperties } from "react";
import { FullBleed } from "@/components/layout/FullBleed";
import { homeBio } from "@/lib/home/content";
import styles from "./HomeBio.module.css";

const words = homeBio.split(" ");

export function HomeBio({
  tone = "dark",
}: {
  /** Alt landing bio sits on the light canvas. */
  tone?: "dark" | "light";
} = {}) {
  return (
    <FullBleed>
      <section
        className={[styles.bio, tone === "light" ? styles.bioLight : ""]
          .filter(Boolean)
          .join(" ")}
        aria-label="About"
      >
        <div className={styles.inner}>
          <p className={styles.copy}>
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className={styles.word}
                style={
                  {
                    "--i": i,
                    "--n": words.length,
                  } as CSSProperties
                }
              >
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>
    </FullBleed>
  );
}
