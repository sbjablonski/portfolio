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
import { useShyScroll } from "@/components/motion/useShyScroll";
import {
  getLandingSoftPath,
  pushLandingSoftPath,
  requestLandingAbout,
  subscribeLandingSoftPath,
} from "@/lib/home/landingAltBridge";
import {
  getNavPendingPath,
  subscribeNavPendingPath,
} from "./navPending";
import styles from "./SiteNav.module.css";

const navLinks = [
  { href: "/", label: "Home", className: styles.linkHome },
  { href: "/archive", label: "Archive", className: styles.linkArchive },
  { href: "/about", label: "About", className: styles.linkAbout },
] as const;

/** Figma 672:32228 — 02 is listed but not routed yet. */
const caseStudyLinks = [
  { href: "/work/brightspeed", index: "01", label: "Brightspeed" },
  { href: null, index: "02", label: "Said Differently" },
  { href: "/work/bealls", index: "03", label: "Bealls Inc." },
] as const;

function isNavCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isCaseStudiesSection(pathname: string) {
  return pathname.startsWith("/work/");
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

function CaseStudyItem({
  href,
  index,
  label,
  incoming,
  outgoing,
  drawing,
  current,
  desktop,
  onClick,
}: {
  href: string | null;
  index: string;
  label: string;
  incoming: boolean;
  outgoing: boolean;
  drawing: boolean;
  current: boolean;
  desktop?: boolean;
  onClick?: () => void;
}) {
  const className = navLinkClass(
    styles.caseStudyItem,
    incoming,
    outgoing,
    drawing,
    desktop,
  );
  const text = (
    <>
      <span className={styles.caseStudyIndex}>{index}</span>
      {` ${label}`}
    </>
  );

  if (!href) {
    return (
      <span className={`${className} ${styles.caseStudyItemStatic}`}>
        {text}
      </span>
    );
  }

  return (
    <Link
      className={className}
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
    >
      {text}
    </Link>
  );
}

function useLandingPathname() {
  const nextPath = usePathname();
  return useSyncExternalStore(
    subscribeLandingSoftPath,
    getLandingSoftPath,
    () => nextPath,
  );
}

export function SiteNav() {
  const nextPathname = usePathname();
  const pathname = useLandingPathname();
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
  const landingAlt =
    pathname === "/" ||
    pathname === "/about" ||
    nextPathname === "/" ||
    nextPathname === "/about";
  const overLight = landingOverLight || caseStudyOverlay === "onLight";
  const overDark = caseStudyOverlay === "onDark";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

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
      pushLandingSoftPath("/");
      setMobileOpen(false);
      return;
    }

    // Archive / case studies stay on this concept page for now.
    if (href === "/archive" || href.startsWith("/work/")) {
      event.preventDefault();
      setCaseStudyOpen(false);
      setMobileOpen(false);
    }
  };
  const mobileMenuId = useId();
  const caseStudyMenuId = useId();
  const mobileRef = useRef<HTMLElement>(null);
  const caseStudyRef = useRef<HTMLDivElement>(null);
  const caseStudyTriggerRef = useRef<HTMLButtonElement>(null);

  const caseStudiesIncoming = isCaseStudiesSection(selectedPath);
  const caseStudiesOutgoing = drawing && isCaseStudiesSection(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setCaseStudyOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!shyVisible) {
      setMobileOpen(false);
      setCaseStudyOpen(false);
    }
  }, [shyVisible]);

  useEffect(() => {
    if (!mobileOpen && !caseStudyOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (mobileOpen) {
        if (mobileRef.current && !mobileRef.current.contains(event.target)) {
          setMobileOpen(false);
        }
      }
      if (caseStudyOpen) {
        if (
          caseStudyRef.current &&
          !caseStudyRef.current.contains(event.target)
        ) {
          setCaseStudyOpen(false);
        }
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (caseStudyOpen) {
        setCaseStudyOpen(false);
        caseStudyTriggerRef.current?.focus();
        return;
      }
      if (mobileOpen) setMobileOpen(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, caseStudyOpen]);

  return (
    <header
      data-chrome="nav"
      className={[
        styles.nav,
        shyVisible ? "" : styles.navHidden,
        landingAlt ? styles.navLandingAlt : "",
        overLight ? styles.navOverlay : "",
        overDark ? styles.navOverlayLight : "",
        mobileOpen ? styles.navMobileOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={styles.inner} aria-label="Site" ref={mobileRef}>
        {navLinks
          .filter((link) => !(landingAlt && link.href === "/"))
          .map((link) => {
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
                  link.href === "/about" || link.href === "/" ? "" : undefined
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

        <div
          className={`${styles.caseStudies} ${styles.linkDesktop}`}
          ref={caseStudyRef}
        >
          <button
            ref={caseStudyTriggerRef}
            type="button"
            className={navLinkClass(
              styles.caseStudiesTrigger,
              caseStudiesIncoming,
              caseStudiesOutgoing,
              drawing,
              false,
            )}
            aria-expanded={landingAlt ? false : caseStudyOpen}
            aria-controls={caseStudyMenuId}
            aria-haspopup="true"
            aria-disabled={landingAlt ? true : undefined}
            onClick={(event) => {
              if (landingAlt) {
                event.preventDefault();
                return;
              }
              setCaseStudyOpen((open) => !open);
            }}
          >
            Case Studies
          </button>
          <ul
            id={caseStudyMenuId}
            className={styles.caseStudyMenu}
            hidden={!caseStudyOpen}
          >
            {caseStudyLinks.map((item) => {
              const incoming = item.href
                ? isNavCurrent(selectedPath, item.href)
                : false;
              const outgoing =
                drawing && item.href
                  ? isNavCurrent(pathname, item.href)
                  : false;
              return (
                <li key={item.index}>
                  <CaseStudyItem
                    {...item}
                    href={landingAlt ? null : item.href}
                    incoming={incoming}
                    outgoing={outgoing}
                    drawing={drawing}
                    current={
                      item.href ? isNavCurrent(pathname, item.href) : false
                    }
                    desktop={false}
                    onClick={() => setCaseStudyOpen(false)}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        <Link
          className={styles.wordmark}
          href="/"
          data-landing-soft=""
          onClick={(event) => onLandingConceptNav(event, "/")}
        >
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
                  aria-current={isNavCurrent(pathname, "/") ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li className={styles.mobileCaseStudies}>
                <span
                  className={navLinkClass(
                    styles.mobileCaseStudiesLabel,
                    caseStudiesIncoming,
                    caseStudiesOutgoing,
                    drawing,
                    false,
                  )}
                >
                  Case Studies
                </span>
                <ul className={styles.mobileCaseStudyList}>
                  {caseStudyLinks.map((item) => {
                    const incoming = item.href
                      ? isNavCurrent(selectedPath, item.href)
                      : false;
                    const outgoing =
                      drawing && item.href
                        ? isNavCurrent(pathname, item.href)
                        : false;
                    return (
                      <li key={item.index}>
                        <CaseStudyItem
                          {...item}
                          href={landingAlt ? null : item.href}
                          incoming={incoming}
                          outgoing={outgoing}
                          drawing={drawing}
                          current={
                            item.href
                              ? isNavCurrent(pathname, item.href)
                              : false
                          }
                          desktop={false}
                          onClick={() => setMobileOpen(false)}
                        />
                      </li>
                    );
                  })}
                </ul>
              </li>
              {navLinks
                .filter((link) => link.href !== "/")
                .map((link) => {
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
                          link.href === "/about" ? "" : undefined
                        }
                        aria-current={
                          isNavCurrent(pathname, link.href) ? "page" : undefined
                        }
                        onClick={(event) =>
                          onLandingConceptNav(event, link.href)
                        }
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
