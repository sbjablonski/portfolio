"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteFooter.module.css";

const columns: { label: string; href: string; external?: boolean }[][] = [
  [
    { label: "Home", href: "/" },
    { label: "Case Studies", href: "/work" },
  ],
  [
    { label: "Archive", href: "/archive" },
    { label: "About", href: "/about" },
  ],
  [{ label: "LinkedIn", href: "https://www.linkedin.com/", external: true }],
];

export function SiteFooter() {
  const pathname = usePathname();
  const flush = pathname === "/";

  return (
    <footer
      data-chrome="footer"
      className={`${styles.footer}${flush ? ` ${styles.flush}` : ""}`}
    >
      {flush ? <hr className={styles.rule} /> : null}
      <div className={styles.inner}>
        <div className={styles.identity}>
          <p className={styles.wordmark}>Stephen Jablonski</p>
          <p className={styles.copyright}>
            © Stephen Jablonski {new Date().getFullYear()}.
          </p>
        </div>
        <nav className={styles.columns} aria-label="Footer">
          {columns.map((column, i) => (
            <ul className={styles.column} key={i}>
              {column.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      className={styles.link}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link className={styles.link} href={link.href}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </div>
    </footer>
  );
}
