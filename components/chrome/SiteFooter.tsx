"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANDING_HOME_PATH } from "@/lib/home/landingAltBridge";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { label: "Home", href: "/" },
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
  const flush = pathname === "/v1";
  /** Frame story (desktop) has no page footer; scroll mode matches landing. */
  const hideOnDesktopFrame =
    !embedded && pathname.startsWith("/work/");
  /** Alt landing uses infinite scroll — no page footer. */
  const hideLandingAlt =
    !embedded && pathname === LANDING_HOME_PATH;

  /** Home: full-screen footer so its content centers when scrolled to the end. */
  const centered = !embedded && pathname === "/";

  if (hideLandingAlt) return null;

  return (
    <footer
      data-chrome="footer"
      className={[
        styles.footer,
        flush ? styles.flush : "",
        centered ? styles.centered : "",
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
