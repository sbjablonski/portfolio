"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANDING_HOME_PATH } from "@/lib/home/landingAltBridge";
import styles from "./SiteFooter.module.css";
import { useHomeFooterPlate } from "./useHomeFooterPlate";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "mailto:stephenbjablonski@gmail.com", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/stephen-jablonski/",
    external: true,
  },
] as const;

function FooterBody() {
  return (
    <>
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
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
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
    </>
  );
}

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

  /** Home: fixed plate, opacity scrubbed across the post-logo runway. */
  const centered = !embedded && pathname === "/";
  const { sentinelRef, interactive, fallbackVisible } =
    useHomeFooterPlate(centered);

  if (hideLandingAlt) return null;

  if (centered) {
    return (
      <>
        {/* Owns --site-footer for nav fade + plate scrub. */}
        <div ref={sentinelRef} className={styles.sentinel} aria-hidden />
        <footer
          data-chrome="footer"
          className={[
            styles.footer,
            styles.plate,
            interactive ? styles.plateInteractive : "",
            fallbackVisible ? styles.plateFallbackVisible : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden={!interactive}
        >
          <FooterBody />
        </footer>
      </>
    );
  }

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
      <FooterBody />
    </footer>
  );
}
