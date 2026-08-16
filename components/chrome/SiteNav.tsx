"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useShyScroll } from "@/components/motion/useShyScroll";
import styles from "./SiteNav.module.css";

const leftLinks = [{ href: "/", label: "Home" }] as const;

const rightLinks = [
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
] as const;

/** Figma Case Study Menu (672:32228). Placeholder hero anchors until pages ship. */
const caseStudyItems = [
  {
    index: "01",
    label: "Brightspeed",
    href: "/#home-hero-brightspeed",
  },
  {
    index: "02",
    label: "Said Differently",
    href: "/#home-hero-said-differently",
  },
  {
    index: "03",
    label: "Bealls Inc.",
    href: "/work/bealls",
  },
] as const;

/** Matches `--ease-out-expo` — short right→left settle. */
const SUBMENU_MOVE_S = 0.5;
const SUBMENU_STAGGER_S = 0.045;
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * On `/`, overlay the Brightspeed cream hero with dark text until that hero
 * leaves the nav band; then restore the solid dark bar.
 */
function useLandingNavOverLight() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [overLight, setOverLight] = useState(isHome);

  useEffect(() => {
    if (!isHome) {
      setOverLight(false);
      return;
    }

    const hero = document.getElementById("home-hero-brightspeed");
    if (!hero) {
      setOverLight(true);
      return;
    }

    const sync = () => {
      const navHeight = 84;
      const rect = hero.getBoundingClientRect();
      setOverLight(rect.bottom > navHeight);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [isHome]);

  return isHome && overLight;
}

export function SiteNav() {
  const pathname = usePathname();
  const shyVisible = useShyScroll();
  const overLight = useLandingNavOverLight();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const caseStudiesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!shyVisible) setMenuOpen(false);
  }, [shyVisible]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const root = caseStudiesRef.current;
      if (!root || !(event.target instanceof Node)) return;
      if (!root.contains(event.target)) setMenuOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      data-chrome="nav"
      className={[
        styles.nav,
        shyVisible ? "" : styles.navHidden,
        overLight ? styles.navOverlay : "",
      ]
        .filter(Boolean)
        .join(" ")}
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
          <li className={styles.caseStudies} ref={caseStudiesRef}>
            <button
              type="button"
              className={styles.link}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Case Studies
            </button>
            {menuOpen ? (
              <ul
                id={menuId}
                className={styles.submenu}
                role="menu"
                aria-label="Case studies"
              >
                {caseStudyItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    role="none"
                    initial={reducedMotion ? false : { x: 28, opacity: 0 }}
                    animate={
                      reducedMotion
                        ? { x: 0, opacity: 1 }
                        : { x: 0, opacity: [0, 0, 1, 1] }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            x: {
                              duration: SUBMENU_MOVE_S,
                              ease: EASE_OUT_EXPO,
                              delay: index * SUBMENU_STAGGER_S,
                            },
                            // Quick 0→1 snap mid-move (hold, flash, hold)
                            opacity: {
                              duration: SUBMENU_MOVE_S,
                              times: [0, 0.45, 0.55, 1],
                              ease: "linear",
                              delay: index * SUBMENU_STAGGER_S,
                            },
                          }
                    }
                  >
                    <Link
                      className={styles.submenuLink}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className={styles.submenuIndex}>{item.index}</span>
                      <span className={styles.submenuLabel}>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            ) : null}
          </li>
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
