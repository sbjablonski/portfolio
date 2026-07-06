"use client";

import Link from "next/link";
import { useShyScroll } from "@/components/motion/useShyScroll";
import styles from "./SiteNav.module.css";

const leftLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Case Studies" },
];

const rightLinks = [
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const shyVisible = useShyScroll();

  return (
    <header
      className={`${styles.nav} ${shyVisible ? "" : styles.navHidden}`}
    >
      <nav className={styles.inner} aria-label="Site">
        <ul className={styles.group}>
          {leftLinks.map((link) => (
            <li key={link.href}>
              <Link className={styles.link} href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className={styles.wordmark} href="/">
          Stephen Jablonski
        </Link>
        <ul className={styles.group}>
          {rightLinks.map((link) => (
            <li key={link.href}>
              <Link className={styles.link} href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
