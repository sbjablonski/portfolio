import Image from "next/image";
import styles from "./ShowcaseImage.module.css";
import { WideColumn } from "@/components/layout/WideColumn";
import { Reveal } from "@/components/motion/Reveal";

/**
 * A wide-column flattened showcase image (signage, store, and product
 * mockups exported whole from Figma), revealed quietly on scroll.
 */
export function ShowcaseImage({
  src,
  alt,
  width,
  height,
  emphasis = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  emphasis?: boolean;
}) {
  return (
    <WideColumn>
      <Reveal emphasis={emphasis}>
        <Image
          className={styles.image}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </Reveal>
    </WideColumn>
  );
}
