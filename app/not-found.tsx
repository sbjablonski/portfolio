import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404",
};

export default function NotFound() {
  return (
    <main data-page="not-found" className={styles.page}>
      <div className={styles.column}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.illustration}
          src="/not-found/illustration.png"
          srcSet="/not-found/illustration.png 1x, /not-found/illustration-2x.png 2x"
          alt=""
          width={235}
          height={357}
        />
        <h1 className={styles.title}>404 ERROR</h1>
        <p className={styles.copy}>
          The page you’re looking for
          <br />
          isn’t this one.
          <br />
          <Link className={styles.rollback} href="/">
            Let’s roll it back.
          </Link>
        </p>
      </div>
    </main>
  );
}
