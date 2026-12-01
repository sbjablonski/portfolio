"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import {
  LANDING_HOME_PATH,
  getLandingSoftPath,
  isLandingSoftPath,
  pushLandingSoftPath,
  requestLandingAbout,
  subscribeLandingSoftPath,
} from "@/lib/home/landingAltBridge";
import { useNavTextStretch } from "@/components/motion/useNavTextStretch";
import {
  getNavPendingPath,
  subscribeNavPendingPath,
} from "./navPending";
import styles from "./SiteNav.module.css";

/** Desktop bar: nameplate left, this link right (Figma Navigation 777:7041). */
const navLinks = [
  { href: "/about", label: "Information", className: styles.linkAbout },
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
  desktop = true,
) {
  return [
    styles.link,
    baseClass,
    desktop ? styles.linkDesktop : "",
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
  /** Classic stacked-hero landing only — alt home uses its own light nav treatment. */
  const isV1Home = pathname === "/v1";
  const [overLight, setOverLight] = useState(isV1Home);

  useEffect(() => {
    if (!isV1Home) {
      setOverLight(false);
      return;
    }

    const lead = document.getElementById("home-landing-lead");

    const sync = () => {
      if (isPageTransitioning()) {
        setOverLight(false);
        return;
      }

      if (!lead) {
        setOverLight(true);
        return;
      }

      const navHeight = readNavHeightPx();
      const rect = lead.getBoundingClientRect();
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
  }, [isV1Home]);

  return isV1Home && overLight;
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

function useLandingPathname() {
  const nextPath = usePathname();
  return useSyncExternalStore(
    subscribeLandingSoftPath,
    getLandingSoftPath,
    () => nextPath,
  );
}

export function SiteNav({
  embedded = false,
}: {
  /** In-flow panel row inside the landing-alt expand grid. */
  embedded?: boolean;
} = {}) {
  const nextPathname = usePathname();
  const pathname = useLandingPathname();
  const pendingPath = useSyncExternalStore(
    subscribeNavPendingPath,
    getNavPendingPath,
    () => null,
  );
  const selectedPath = pendingPath ?? pathname;
  const drawing = pendingPath !== null;
  const landingOverLight = useLandingNavOverLight();
  const caseStudyOverlay = useCaseStudyNavOverlay();
  const landingAlt =
    isLandingSoftPath(pathname) || isLandingSoftPath(nextPathname);
  const headerRef = useRef<HTMLElement>(null);
  // Mirrors the early returns below: the header only renders in one of the two modes.
  const headerRendered = landingAlt ? embedded : !embedded;
  useNavTextStretch(headerRef, headerRendered);
  const overLight = landingOverLight || caseStudyOverlay === "onLight";
  const overDark = caseStudyOverlay === "onDark";
  const [mobileOpen, setMobileOpen] = useState(false);

  const onLandingConceptNav = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
  ) => {
    if (!landingAlt) return;

    if (href === "/about") {
      event.preventDefault();
      requestLandingAbout();
      setMobileOpen(false);
      return;
    }

    if (href === "/") {
      event.preventDefault();
      pushLandingSoftPath(LANDING_HOME_PATH);
      setMobileOpen(false);
      return;
    }
  };
  const mobileMenuId = useId();
  const mobileRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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

  // Sticky chrome stays off on landing-alt; the grid mounts an embedded copy.
  if (landingAlt && !embedded) return null;
  if (!landingAlt && embedded) return null;

  return (
    <header
      ref={headerRef}
      data-chrome="nav"
      className={[
        styles.nav,
        embedded ? styles.navEmbedded : "",
        landingAlt ? styles.navLandingAlt : "",
        overLight ? styles.navOverlay : "",
        overDark ? styles.navOverlayLight : "",
        mobileOpen ? styles.navMobileOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={styles.inner} aria-label="Site" ref={mobileRef}>
        <Link
          className={styles.wordmark}
          href="/"
          data-landing-soft={landingAlt ? "" : undefined}
          onClick={(event) => onLandingConceptNav(event, "/")}
        >
          Stephen Jablonski
        </Link>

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
              data-landing-soft={
                landingAlt && link.href === "/about" ? "" : undefined
              }
              aria-current={
                isNavCurrent(pathname, link.href) ? "page" : undefined
              }
              onClick={(event) => onLandingConceptNav(event, link.href)}
            >
              {link.label}
            </Link>
          );
        })}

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
              <li>
                <Link
                  className={navLinkClass(
                    "",
                    isNavCurrent(selectedPath, "/"),
                    drawing && isNavCurrent(pathname, "/"),
                    drawing,
                    false,
                  )}
                  href="/"
                  data-landing-soft={landingAlt ? "" : undefined}
                  aria-current={isNavCurrent(pathname, "/") ? "page" : undefined}
                  onClick={(event) => {
                    onLandingConceptNav(event, "/");
                    setMobileOpen(false);
                  }}
                >
                  Home
                </Link>
              </li>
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
                        false,
                      )}
                      href={link.href}
                      data-landing-soft={
                        landingAlt && link.href === "/about" ? "" : undefined
                      }
                      aria-current={
                        isNavCurrent(pathname, link.href) ? "page" : undefined
                      }
                      onClick={(event) => onLandingConceptNav(event, link.href)}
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
