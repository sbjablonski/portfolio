import { loadIntroHeroMarkup } from "@/lib/home/introHeroMarkup";
import { LandingIntroStage } from "@/components/home/LandingIntroStage";
import styles from "./LandingIntro.module.css";

/**
 * Landing intro — Figma 1117:3646 (Bio Section, 1440×800).
 * Inline Figma Motion SVG plays once on load, then holds the final frame.
 * Horse fill stays rose (`#9a4848`); canvas is fixed mist `#d6d8da`.
 */
export function LandingIntro() {
  const introHeroMarkup = loadIntroHeroMarkup();

  return (
    <section
      id="home-landing-intro"
      className={styles.intro}
      aria-label="Concept and Craft, 2027. Design and direction, Stephen Jablonski. Clear and consistent."
    >
      <div className={styles.scale}>
        <LandingIntroStage markup={introHeroMarkup} />
      </div>
    </section>
  );
}
