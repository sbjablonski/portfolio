import Image from "next/image";
import styles from "./LogoGrid.module.css";

type Logo = { name: string; file: string; mark?: boolean };

/** 3 × 4 grid as laid out in Figma (1264:52). `mark` logos are smaller speech-bubble marks, sized to the Figma layout. */
const rows: readonly (Logo | null)[][] = [
  [
    { name: "Kraft Heinz", file: "kraft-heinz.svg" },
    { name: "Restaurant Brands International", file: "rbi.svg" },
    { name: "Yum! Brands", file: "yum-brands.png", mark: true },
  ],
  [
    { name: "AB InBev", file: "ab-inbev.svg" },
    { name: "Proximo", file: "proximo.svg" },
    { name: "Constellation Brands", file: "constellation-brands.svg" },
  ],
  [
    { name: "Bealls", file: "bealls.svg" },
    { name: "Brightspeed", file: "brightspeed.svg" },
    { name: "eBay", file: "ebay.svg" },
  ],
  [
    { name: "Goodyear", file: "goodyear.svg" },
    { name: "Southwest Airlines", file: "southwest.svg" },
    { name: "Capital One", file: "capital-one.svg" },
  ],
];

export function LogoGrid() {
  return (
    <section className={styles.block} aria-label="Clients">
      <ul className={styles.grid}>
        {rows.flat().map((logo, index) => (
          <li className={styles.cell} key={logo?.file ?? `empty-${index}`}>
            {logo ? (
              <Image
                className={logo.mark ? styles.mark : styles.logo}
                src={`/home/logos/${logo.file}`}
                alt={logo.name}
                width={logo.mark ? 720 : 240}
                height={logo.mark ? 600 : 120}
                sizes="(max-width: 768px) 33vw, 240px"
              />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
