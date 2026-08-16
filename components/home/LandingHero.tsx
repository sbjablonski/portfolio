import Image from "next/image";
import Link from "next/link";
import { FullBleed } from "@/components/layout/FullBleed";
import styles from "./LandingHero.module.css";

/**
 * Static full-bleed case-study hero for the landing page (600px Figma crop).
 * Swap for an animated leaf later using the same shell.
 */
export function LandingHero({
  label,
  image,
  imageWidth,
  imageHeight,
  href,
  priority = false,
}: {
  label: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  href?: string;
  priority?: boolean;
}) {
  const media = (
    <section className={styles.hero} role="img" aria-label={label}>
      <Image
        src={image}
        alt={label}
        width={imageWidth}
        height={imageHeight}
        className={styles.image}
        sizes="100vw"
        priority={priority}
        style={{ width: "100%", height: "100%" }}
      />
    </section>
  );

  return (
    <FullBleed>
      {href ? (
        <Link className={styles.link} href={href}>
          {media}
        </Link>
      ) : (
        media
      )}
    </FullBleed>
  );
}
