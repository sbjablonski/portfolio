"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Archive", href: "/archive" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", external: true },
  { label: "Case Studies", href: "/work/bealls" },
  { label: "About", href: "/about" },
] as const;

export function SiteFooter({
  embedded = false,
}: {
  /** In-frame end credits (789:513) — always visible, no page chrome spacing. */
  embedded?: boolean;
} = {}) {
  const pathname = usePathname();
  const flush = pathname === "/" || pathname === "/v1";
  /** Frame story (desktop) has no page footer; scroll mode matches landing. */
  const hideOnDesktopFrame =
    !embedded && pathname.startsWith("/work/");

  return (
    <footer
      data-chrome="footer"
      className={[
        styles.footer,
        flush ? styles.flush : "",
        hideOnDesktopFrame ? styles.hideOnDesktopFrame : "",
        embedded ? styles.embedded : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <hr className={styles.rule} />
      <div className={styles.inner}>
        <div className={styles.identity}>
          <p className={styles.wordmark}>Stephen Jablonski</p>
          <p className={styles.copyright}>
            © Stephen Jablonski {new Date().getFullYear()}.
          </p>
        </div>
        <nav className={styles.nav} aria-label="Footer">
          <ul className={styles.linkGrid}>
            {footerLinks.map((link) => (
              <li className={styles.linkGridItem} key={link.label}>
                {"external" in link && link.external ? (
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href}>{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
