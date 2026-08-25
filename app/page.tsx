import { BeallsLandingHero } from "@/components/home/BeallsLandingHero";
import { BrightspeedHero } from "@/components/home/BrightspeedHero";
import { HomeBio } from "@/components/home/HomeBio";
import { HomeClients } from "@/components/home/HomeClients";
import { HomeEntrance } from "@/components/home/HomeEntrance";
import { HomePortfolioGrid } from "@/components/home/HomePortfolioGrid";
import { SaidDifferentlyHero } from "@/components/home/SaidDifferentlyHero";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.home}>
      <HomeEntrance>
        <BrightspeedHero />
        <SaidDifferentlyHero />
        <BeallsLandingHero />
      </HomeEntrance>
      <HomeBio />
      <HomePortfolioGrid />
      <HomeClients />
    </main>
  );
}
