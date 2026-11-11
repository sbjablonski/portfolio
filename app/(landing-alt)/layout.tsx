import { LandingExpandGrid } from "@/components/home/LandingExpandGrid";
import styles from "../page.module.css";

/** Shared shell so `/` ↔ `/about` keeps the expand grid mounted (soft About URL). */
export default function LandingAltLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className={styles.homeAlt} data-page="landing-alt">
      <LandingExpandGrid />
      {children}
    </main>
  );
}
