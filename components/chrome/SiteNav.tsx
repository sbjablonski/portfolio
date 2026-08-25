"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useShyScroll } from "@/components/motion/useShyScroll";
import {
  getNavPendingPath,
  subscribeNavPendingPath,
} from "./navPending";
import styles from "./SiteNav.module.css";

const navLinks = [
  { href: "/", label: "Home", className: styles.linkHome },
  { href: "/work/bealls", label: "Case Studies", className: styles.linkCaseStudies },
  { href: "/archive", label: "Archive", className: styles.linkArchive },
  { href: "/about", label: "About", className: styles.linkAbout },
] as const;

function isNavCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function navLinkClass(
  baseClass: string,
  incoming: boolean,
  outgoing: boolean,
  drawing: boolean,
) {
  return [
    styles.link,
    baseClass,
    styles.linkDesktop,
    incoming || outgoing ? styles.linkCurrent : "",
    drawing && incoming ? styles.linkCurrentDraw : "",
    drawing && outgoing ? styles.linkCurrentOut : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function isPageTransitioning() {
  const phase = document.documentElement.dataset.pageTransition;
  return phase === "out" || phase === "pending-in" || phase === "in";
}

function readNavHeightPx() {
  if (typeof document === "undefined") return 80;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--size-nav-height")
    .trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 80;
}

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

    const sync = () => {
      if (isPageTransitioning()) {
        setOverLight(false);
        return;
      }

      if (!hero) {
        setOverLight(true);
        return;
      }

      const navHeight = readNavHeightPx();
      const rect = hero.getBoundingClientRect();
      setOverLight(rect.bottom > navHeight);
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-page-transition"],
    });
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [isHome]);

  return isHome && overLight;
}

/** Case-study full-bleed frames set `html[data-nav-overlay]` (Figma Navigation Variant). */
function useCaseStudyNavOverlay(): "off" | "onLight" | "onDark" {
  const [overlay, setOverlay] = useState<"off" | "onLight" | "onDark">("off");

  useEffect(() => {
    const sync = () => {
      if (isPageTransitioning()) {
        setOverlay("off");
        return;
      }
      if (document.documentElement.dataset.navOverlay === undefined) {
        setOverlay("off");
        return;
      }
      setOverlay(
        document.documentElement.dataset.navOverlay === "light"
          ? "onDark"
          : "onLight",
      );
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-nav-overlay", "data-page-transition"],
    });
    return () => observer.disconnect();
  }, []);

  return overlay;
}

export function SiteNav() {
  const pathname = usePathname();
  const pendingPath = useSyncExternalStore(
    subscribeNavPendingPath,
    getNavPendingPath,
    () => null,
  );
  const selectedPath = pendingPath ?? pathname;
  const drawing = pendingPath !== null;
  const shyVisible = useShyScroll();
  const landingOverLight = useLandingNavOverLight();
  const caseStudyOverlay = useCaseStudyNavOverlay();
  const overLight = landingOverLight || caseStudyOverlay === "onLight";
  const overDark = caseStudyOverlay === "onDark";
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();
  const mobileRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!shyVisible) setMobileOpen(false);
  }, [shyVisible]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (mobileRef.current && !mobileRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      data-chrome="nav"
      className={[
        styles.nav,
        shyVisible ? "" : styles.navHidden,
        overLight ? styles.navOverlay : "",
        overDark ? styles.navOverlayLight : "",
        mobileOpen ? styles.navMobileOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={styles.inner} aria-label="Site" ref={mobileRef}>
        {navLinks.map((link) => {
          const incoming = isNavCurrent(selectedPath, link.href);
          const outgoing = drawing && isNavCurrent(pathname, link.href);
          return (
            <Link
              key={link.href}
              className={navLinkClass(
                link.className,
                incoming,
                outgoing,
                drawing,
              )}
              href={link.href}
              aria-current={isNavCurrent(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}

        <Link className={styles.wordmark} href="/">
          Stephen Jablonski
        </Link>

        <button
          type="button"
          className={styles.hamburger}
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className={styles.hamburgerLine} aria-hidden />
          <span className={styles.hamburgerLine} aria-hidden />
        </button>

        {mobileOpen ? (
          <div id={mobileMenuId} className={styles.mobilePanel}>
            <ul className={styles.mobileList}>
              {navLinks.map((link) => {
                const incoming = isNavCurrent(selectedPath, link.href);
                const outgoing = drawing && isNavCurrent(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      className={navLinkClass(
                        "",
                        incoming,
                        outgoing,
                        drawing,
                      )}
                      href={link.href}
                      aria-current={
                        isNavCurrent(pathname, link.href) ? "page" : undefined
                      }
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
