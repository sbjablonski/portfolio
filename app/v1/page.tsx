import { BeallsLandingHero } from "@/components/home/BeallsLandingHero";
import { BrightspeedHero } from "@/components/home/BrightspeedHero";
import { HomeBio } from "@/components/home/HomeBio";
import { HomeClients } from "@/components/home/HomeClients";
import { HomeEntrance } from "@/components/home/HomeEntrance";
import { HomePortfolioGrid } from "@/components/home/HomePortfolioGrid";
import { LandingIntro } from "@/components/home/LandingIntro";
import { LandingLead } from "@/components/home/LandingLead";
import { SaidDifferentlyHero } from "@/components/home/SaidDifferentlyHero";
import styles from "./page.module.css";

/** Archived stacked-hero landing (pre expand-grid home). */
export default function LandingV1Page() {
  return (
    <main className={styles.home}>
      <HomeEntrance>
        <LandingLead>
          <LandingIntro />
          <BrightspeedHero />
        </LandingLead>
        <SaidDifferentlyHero />
        <BeallsLandingHero />
      </HomeEntrance>
      <HomeBio />
      <HomePortfolioGrid />
      <HomeClients />
    </main>
  );
}
