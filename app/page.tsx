import { BrightspeedHero } from "@/components/home/BrightspeedHero";
import { HomeBio } from "@/components/home/HomeBio";
import { HomeClients } from "@/components/home/HomeClients";
import { HomeEntrance } from "@/components/home/HomeEntrance";
import { HomePortfolioGrid } from "@/components/home/HomePortfolioGrid";
import { LandingHero } from "@/components/home/LandingHero";
import { SaidDifferentlyHero } from "@/components/home/SaidDifferentlyHero";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.home}>
      <HomeEntrance>
        <BrightspeedHero />
        <SaidDifferentlyHero />
        <LandingHero
          label="bealls"
          image="/home/heroes/bealls.png"
          imageWidth={1024}
          imageHeight={427}
          href="/work/bealls"
        />
      </HomeEntrance>
      <HomeBio />
      <HomePortfolioGrid />
      <HomeClients />
    </main>
  );
}
