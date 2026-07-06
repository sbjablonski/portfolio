import Image from "next/image";
import styles from "./BrandLogosPanel.module.css";
import { WideColumn } from "@/components/layout/WideColumn";
import { Reveal } from "@/components/motion/Reveal";

export function BrandLogosPanel() {
  return (
    <WideColumn>
      <Reveal emphasis>
        <div className={styles.panel}>
          <Image
            src="/work/bealls/intro/brand-logos.png"
            alt="Bealls Inc., bealls, Bealls Florida, and Home Centric wordmarks on white"
            width={2536}
            height={1400}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className={styles.image}
          />
        </div>
      </Reveal>
    </WideColumn>
  );
}
