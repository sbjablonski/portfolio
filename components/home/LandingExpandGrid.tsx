"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { breakpoints } from "@/lib/breakpoints";
import {
  LANDING_ALT_ABOUT_ID,
  arrangementAfterExpand,
  arrangementWithAboutAtRow,
  buildLandingAltLayout,
  cloneArrangement,
  flattenArrangement,
  restingArrangement,
  type LandingAltArrangement,
  type LandingAltCard,
  type LandingAltExpandPhase,
} from "@/lib/home/landingAlt";
import {
  getLandingSoftPath,
  pushLandingSoftPath,
  subscribeLandingAbout,
  subscribeLandingSoftPath,
} from "@/lib/home/landingAltBridge";
import styles from "./LandingExpandGrid.module.css";

const EXPAND_S = 0.5;

/** Conceptual stand-ins — solid colors instead of art while motion is tuned. */
const PANEL_SWATCH: Record<string, string> = {
  "said-differently": "#5b7cfa",
  brightspeed: "#f0c43a",
  dobel: "#c4b8a8",
  corona: "#2f9e6b",
  "pizza-hut": "#e23b2f",
  bealls: "#3d6b8a",
  philadelphia: "#8b4d9a",
  divvy: "#1a9b8e",
};

type InteractionMode = "mobile" | "tablet" | "desktop";

function subscribeInteractionMode(onStoreChange: () => void) {
  const mobileMq = window.matchMedia(`(max-width: ${breakpoints.md - 1}px)`);
  const desktopMq = window.matchMedia(
    `(min-width: ${breakpoints.lg}px) and (hover: hover) and (pointer: fine)`,
  );
  mobileMq.addEventListener("change", onStoreChange);
  desktopMq.addEventListener("change", onStoreChange);
  return () => {
    mobileMq.removeEventListener("change", onStoreChange);
    desktopMq.removeEventListener("change", onStoreChange);
  };
}

function getInteractionMode(): InteractionMode {
  if (typeof window === "undefined") return "desktop";
  if (window.matchMedia(`(max-width: ${breakpoints.md - 1}px)`).matches) {
    return "mobile";
  }
  if (
    window.matchMedia(
      `(min-width: ${breakpoints.lg}px) and (hover: hover) and (pointer: fine)`,
    ).matches
  ) {
    return "desktop";
  }
  return "tablet";
}

function useInteractionMode() {
  return useSyncExternalStore(
    subscribeInteractionMode,
    getInteractionMode,
    () => "desktop" as InteractionMode,
  );
}

/**
 * Pick top / center / bottom by which row midpoint is nearest the viewport
 * center. Call only after equal-height (flat) rows have painted.
 */
function viewerCenteredRowIndex(grid: HTMLElement | null): number {
  if (!grid) return 1;
  const rows = grid.querySelectorAll<HTMLElement>("[data-expand-row]");
  if (rows.length === 0) return 1;

  const viewCenter = window.innerHeight / 2;
  let best = 1;
  let bestDist = Number.POSITIVE_INFINITY;

  rows.forEach((row, index) => {
    const rect = row.getBoundingClientRect();
    const mid = (rect.top + rect.bottom) / 2;
    const dist = Math.abs(mid - viewCenter);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });

  return Math.max(0, Math.min(2, best));
}

function useLandingPath() {
  const nextPath = usePathname();
  return useSyncExternalStore(
    subscribeLandingSoftPath,
    getLandingSoftPath,
    () => nextPath,
  );
}

export function LandingExpandGrid() {
  const pathname = useLandingPath();
  const reducedMotion = useReducedMotion();
  const mode = useInteractionMode();
  const [arrangement, setArrangement] = useState<LandingAltArrangement>(() =>
    restingArrangement(),
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<LandingAltExpandPhase | null>(null);
  const [hostReflowLive, setHostReflowLive] = useState(true);
  const [closeTarget, setCloseTarget] = useState<LandingAltArrangement | null>(
    null,
  );
  const [closeExpandedId, setCloseExpandedId] = useState<string | null>(null);
  const [closeDismiss, setCloseDismiss] = useState(false);
  /** Base topology for the in-flight open (pre-expand arrangement). */
  const [openBase, setOpenBase] = useState<LandingAltArrangement | null>(null);

  const gridRef = useRef<HTMLElement>(null);
  const focusRowRef = useRef<HTMLDivElement | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const animatingRef = useRef(false);
  const pendingIdRef = useRef<string | null>(null);
  const pendingAboutRef = useRef(false);
  const expandedIdRef = useRef<string | null>(null);
  const phaseRef = useRef<LandingAltExpandPhase | null>(null);
  const arrangementRef = useRef(arrangement);
  const openBaseRef = useRef<LandingAltArrangement | null>(null);
  /** Arrangement before the current expand — Esc returns here (unexpanded). */
  const preExpandRef = useRef<LandingAltArrangement | null>(null);
  const closeFlatRef = useRef<LandingAltArrangement | null>(null);
  const bootAboutRef = useRef(false);

  expandedIdRef.current = expandedId;
  phaseRef.current = phase;
  arrangementRef.current = arrangement;
  openBaseRef.current = openBase;

  const clearTimers = () => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  const syncAboutUrl = useEffectEvent((open: boolean) => {
    // history.pushState — avoids app/template remount + page-transition motion.
    pushLandingSoftPath(open ? "/about" : "/");
  });

  const resetToRest = useEffectEvent(() => {
    clearTimers();
    animatingRef.current = false;
    pendingIdRef.current = null;
    pendingAboutRef.current = false;
    closeFlatRef.current = null;
    preExpandRef.current = null;
    setOpenBase(null);
    openBaseRef.current = null;
    setCloseTarget(null);
    setCloseExpandedId(null);
    setCloseDismiss(false);
    setHostReflowLive(true);
    const rest = restingArrangement();
    arrangementRef.current = rest;
    setArrangement(rest);
    expandedIdRef.current = null;
    setExpandedId(null);
    phaseRef.current = null;
    setPhase(null);
  });

  const finishOpenSequence = useEffectEvent(() => {
    settleTimerRef.current = null;

    const pending = pendingIdRef.current;
    pendingIdRef.current = null;

    const base = openBaseRef.current ?? arrangementRef.current;
    const id = expandedIdRef.current;
    const nextArrangement = id
      ? arrangementAfterExpand(base, id)
      : arrangementRef.current;
    arrangementRef.current = nextArrangement;
    setArrangement(nextArrangement);
    openBaseRef.current = null;
    setOpenBase(null);

    if (pendingAboutRef.current) {
      pendingAboutRef.current = false;
      phaseRef.current = "settled";
      setPhase("settled");
      animatingRef.current = false;
      runAboutSequence();
      return;
    }

    if (pending && pending !== id) {
      phaseRef.current = "settled";
      setPhase("settled");
      animatingRef.current = false;
      runExpandSequence(pending);
      return;
    }

    animatingRef.current = false;
    setHostReflowLive(true);
    phaseRef.current = "settled";
    setPhase("settled");
  });

  const finishCloseSequence = useEffectEvent(() => {
    settleTimerRef.current = null;

    const pending = pendingIdRef.current;
    pendingIdRef.current = null;

    const flat =
      closeFlatRef.current ?? flattenArrangement(arrangementRef.current);
    closeFlatRef.current = null;

    animatingRef.current = false;
    setHostReflowLive(true);
    setCloseTarget(null);
    setCloseExpandedId(null);
    setCloseDismiss(false);
    openBaseRef.current = null;
    setOpenBase(null);

    arrangementRef.current = flat;
    setArrangement(flat);
    expandedIdRef.current = null;
    setExpandedId(null);
    phaseRef.current = null;
    setPhase(null);

    if (pendingAboutRef.current) {
      pendingAboutRef.current = false;
      runAboutSequence();
      return;
    }

    if (pending) {
      runExpandSequence(pending);
    }
  });

  const runExpandSequence = useEffectEvent((id: string) => {
    clearTimers();
    pendingIdRef.current = null;
    animatingRef.current = true;

    const currentArrangement = cloneArrangement(arrangementRef.current);

    // Snapshot for Esc — return to this unexpanded topology, not flatten(settled).
    preExpandRef.current = cloneArrangement(currentArrangement);
    openBaseRef.current = currentArrangement;
    setOpenBase(currentArrangement);
    setCloseTarget(null);
    setCloseExpandedId(null);
    setCloseDismiss(false);
    closeFlatRef.current = null;
    setHostReflowLive(false);
    expandedIdRef.current = id;
    setExpandedId(id);

    if (reducedMotion) {
      const next = arrangementAfterExpand(currentArrangement, id);
      arrangementRef.current = next;
      setArrangement(next);
      openBaseRef.current = null;
      setOpenBase(null);
      animatingRef.current = false;
      setHostReflowLive(true);
      phaseRef.current = "settled";
      setPhase("settled");
      return;
    }

    phaseRef.current = "open";
    setPhase("open");
  });

  const runAboutInsertAndExpand = useEffectEvent(() => {
    animatingRef.current = true;

    // Flatten to equal-height rows first so measurement isn't biased by a tall expand.
    const flat = flattenArrangement(arrangementRef.current);
    arrangementRef.current = flat;
    setArrangement(flat);
    expandedIdRef.current = null;
    setExpandedId(null);
    phaseRef.current = null;
    setPhase(null);
    setOpenBase(null);
    openBaseRef.current = null;

    // Double rAF: wait until flat rows have painted, then pick top/center/bottom.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const rowIndex = viewerCenteredRowIndex(gridRef.current);
        const withAbout = arrangementWithAboutAtRow(
          arrangementRef.current,
          rowIndex,
        );
        arrangementRef.current = withAbout;
        setArrangement(withAbout);

        requestAnimationFrame(() => {
          runExpandSequence(LANDING_ALT_ABOUT_ID);
        });
      });
    });
  });

  const runAboutSequence = useEffectEvent(() => {
    if (mode === "mobile") return;

    if (
      expandedIdRef.current === LANDING_ALT_ABOUT_ID &&
      phaseRef.current !== null
    ) {
      syncAboutUrl(true);
      return;
    }

    if (animatingRef.current) {
      pendingAboutRef.current = true;
      return;
    }

    // Address bar updates immediately; expand motion stays in-place (no template remount).
    syncAboutUrl(true);

    // Flatten any open project first, then insert About on the centered row.
    if (expandedIdRef.current && phaseRef.current !== null) {
      pendingAboutRef.current = true;
      runCloseSequence();
      return;
    }

    runAboutInsertAndExpand();
  });

  const runCloseSequence = useEffectEvent(() => {
    if (!expandedIdRef.current || phaseRef.current === null) {
      resetToRest();
      return;
    }

    if (phaseRef.current === "closing") return;

    clearTimers();
    pendingIdRef.current = null;
    animatingRef.current = true;

    if (phaseRef.current === "open") {
      const base = openBaseRef.current ?? arrangementRef.current;
      const id = expandedIdRef.current;
      if (id) {
        const next = arrangementAfterExpand(base, id);
        arrangementRef.current = next;
        setArrangement(next);
      }
      openBaseRef.current = null;
      setOpenBase(null);
    }

    const dismissingAbout = expandedIdRef.current === LANDING_ALT_ABOUT_ID;
    if (dismissingAbout && !pendingAboutRef.current) {
      syncAboutUrl(false);
    }

    // About: leave the grid. Projects: return to pre-expand rows (Dobel back
    // beside Bealls), not a rebalance of the settled "selection alone" layout.
    const closeSource = dismissingAbout
      ? arrangementRef.current
      : (preExpandRef.current ?? arrangementRef.current);
    const flat = flattenArrangement(closeSource);
    closeFlatRef.current = flat;
    preExpandRef.current = null;

    if (reducedMotion) {
      arrangementRef.current = flat;
      setArrangement(flat);
      expandedIdRef.current = null;
      setExpandedId(null);
      phaseRef.current = null;
      setPhase(null);
      animatingRef.current = false;
      setHostReflowLive(true);
      setCloseTarget(null);
      setCloseExpandedId(null);
      setCloseDismiss(false);
      closeFlatRef.current = null;
      if (pendingAboutRef.current) {
        pendingAboutRef.current = false;
        runAboutSequence();
      }
      return;
    }

    setCloseTarget(flat);
    setCloseExpandedId(null);
    setCloseDismiss(dismissingAbout);
    setHostReflowLive(false);
    phaseRef.current = "closing";
    setPhase("closing");
  });

  const beginExpand = useEffectEvent((id: string) => {
    if (mode === "mobile") return;

    if (expandedIdRef.current === id && phaseRef.current !== null) {
      pendingIdRef.current = null;
      return;
    }

    if (animatingRef.current) {
      pendingIdRef.current = id;
      return;
    }

    // Expanding a project while About is open: dismiss About first, then expand.
    if (
      expandedIdRef.current === LANDING_ALT_ABOUT_ID &&
      id !== LANDING_ALT_ABOUT_ID
    ) {
      pendingIdRef.current = id;
      runCloseSequence();
      return;
    }

    runExpandSequence(id);
  });

  useEffect(() => {
    return subscribeLandingAbout(() => {
      runAboutSequence();
    });
  }, []);

  // Hard load / soft land on /about with grid already mounted.
  useEffect(() => {
    if (pathname === "/about") {
      if (bootAboutRef.current) return;
      if (expandedIdRef.current === LANDING_ALT_ABOUT_ID) return;
      bootAboutRef.current = true;
      runAboutSequence();
      return;
    }

    bootAboutRef.current = false;
    // Wordmark / back to `/` while About is open — dismiss (panel leaves).
    if (
      pathname === "/" &&
      expandedIdRef.current === LANDING_ALT_ABOUT_ID &&
      phaseRef.current !== null &&
      phaseRef.current !== "closing"
    ) {
      runCloseSequence();
    }
  }, [pathname]);

  // Open / close: after seed frame, start the dual-instance reflow.
  useEffect(() => {
    if (phase !== "open" && phase !== "closing") return;
    if (hostReflowLive) return;

    if (reducedMotion) {
      setHostReflowLive(true);
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setHostReflowLive(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [phase, hostReflowLive, reducedMotion]);

  useEffect(() => {
    if (phase !== "open" || !hostReflowLive) return;

    if (reducedMotion) {
      finishOpenSequence();
      return;
    }

    const timer = window.setTimeout(() => {
      finishOpenSequence();
    }, EXPAND_S * 1000);
    settleTimerRef.current = timer;

    return () => window.clearTimeout(timer);
  }, [phase, hostReflowLive, reducedMotion, expandedId]);

  useEffect(() => {
    if (phase !== "closing" || !hostReflowLive) return;

    if (reducedMotion) {
      finishCloseSequence();
      return;
    }

    const timer = window.setTimeout(() => {
      finishCloseSequence();
    }, EXPAND_S * 1000);
    settleTimerRef.current = timer;

    return () => window.clearTimeout(timer);
  }, [phase, hostReflowLive, reducedMotion, expandedId]);

  useEffect(() => {
    if (mode === "mobile") resetToRest();
  }, [mode]);

  useEffect(() => {
    if (!expandedId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        runCloseSequence();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (mode === "mobile") return;
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-expand-card]")) return;
      runCloseSequence();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [expandedId, mode]);

  useEffect(() => () => clearTimers(), []);

  const onCardClick = (
    event: MouseEvent,
    card: LandingAltCard,
    opts?: { collapsing?: boolean },
  ) => {
    if (mode === "mobile") {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (opts?.collapsing) return;

    // Stay on this concept page — no outbound navigation from panels.
    if (
      expandedId === card.id &&
      phase === "settled" &&
      !animatingRef.current
    ) {
      return;
    }
    beginExpand(card.id);
  };

  const layoutArrangement =
    phase === "open" && openBase
      ? openBase
      : phase === "closing"
        ? arrangement
        : arrangement;

  const layout = buildLandingAltLayout(
    mode === "mobile" ? null : expandedId,
    mode === "mobile" ? null : phase,
    {
      hostReflowLive: mode === "mobile" ? true : hostReflowLive,
      arrangement: mode === "mobile" ? restingArrangement() : layoutArrangement,
      closeTarget:
        mode === "mobile" ? undefined : (closeTarget ?? undefined),
      closeExpandedId: mode === "mobile" ? undefined : closeExpandedId,
      closeDismiss: mode === "mobile" ? undefined : closeDismiss,
    },
  );

  return (
    <section
      ref={gridRef}
      className={styles.grid}
      aria-label="Selected work"
      data-expand-phase={phase ?? "rest"}
      data-reduced-motion={reducedMotion ? "" : undefined}
    >
      {layout.map((row) => (
        <div
          key={row.id}
          ref={row.focused ? focusRowRef : undefined}
          className={[styles.row, row.tall ? styles.rowTall : ""]
            .filter(Boolean)
            .join(" ")}
          data-expand-row=""
          data-expand-focus={row.focused ? "" : undefined}
        >
          {row.items.map(({ card, cols, collapsing, entering }) => {
            const isExpanded =
              mode !== "mobile" &&
              expandedId === card.id &&
              !collapsing &&
              !entering;
            const isAbout = card.id === LANDING_ALT_ABOUT_ID;
            const flexGrow = collapsing ? 0 : Math.max(cols, 0);
            const swatch = isAbout
              ? undefined
              : (PANEL_SWATCH[card.id] ?? "#888888");

            const media = (
              <span
                className={[
                  styles.swatch,
                  isAbout ? styles.swatchAbout : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={
                  swatch
                    ? ({ background: swatch } as CSSProperties)
                    : undefined
                }
              >
                <span className={styles.swatchLabel}>{card.label}</span>
              </span>
            );

            return (
              <article
                key={`${row.id}-${card.id}`}
                className={[
                  styles.slot,
                  isExpanded ? styles.slotExpanded : "",
                  collapsing ? styles.slotCollapsing : "",
                  entering && !hostReflowLive ? styles.slotEntering : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ flexGrow } as CSSProperties}
              >
                <button
                  type="button"
                  className={styles.card}
                  aria-label={
                    isAbout
                      ? "About"
                      : card.href
                        ? `Expand ${card.label}`
                        : card.label
                  }
                  data-expand-card={card.id}
                  onClick={(event) =>
                    onCardClick(event, card, { collapsing })
                  }
                >
                  {media}
                </button>
              </article>
            );
          })}
        </div>
      ))}
    </section>
  );
}
