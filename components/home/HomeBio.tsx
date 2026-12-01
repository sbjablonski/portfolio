import type { CSSProperties } from "react";
import { FullBleed } from "@/components/layout/FullBleed";
import { homeBio } from "@/lib/home/content";
import { ScrollDistortText } from "./ScrollDistortText";
import styles from "./HomeBio.module.css";

const words = homeBio.split(" ");

export function HomeBio({
  tone = "dark",
  embedded = false,
  distort = false,
}: {
  /** Alt landing bio sits on the light canvas. */
  tone?: "dark" | "light";
  /** Skip FullBleed when mounted inside the expand grid lower band. */
  embedded?: boolean;
  /** Scroll-in blur/squash per line instead of the word-by-word fade. */
  distort?: boolean;
} = {}) {
  const section = (
    <section
      className={[styles.bio, tone === "light" ? styles.bioLight : ""]
        .filter(Boolean)
        .join(" ")}
      aria-label="About"
    >
      <div className={styles.inner}>
        {distort ? (
          <ScrollDistortText text={homeBio} className={styles.copyDistort} />
        ) : (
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
        )}
      </div>
    </section>
  );

  if (embedded) return section;
  return <FullBleed>{section}</FullBleed>;
}
