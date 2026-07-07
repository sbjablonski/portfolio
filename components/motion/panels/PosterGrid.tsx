"use client";

import Image from "next/image";
import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import { WideColumn } from "@/components/layout/WideColumn";
import { Reveal } from "@/components/motion/Reveal";
import {
  BEALLS_POSTER_GRID_PANEL,
  POSTER_GRID_CENTER_IO,
} from "@/lib/bealls/posterGridPanel";
import { isPanelVerticallyCentered } from "@/lib/motion/panelCenter";
import {
  holdSvgAtEnd,
  pauseSvgAtFrameZero,
  playSvgFromArmed,
  rearmFromHold,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import { wirePosterCellHovers } from "@/lib/bealls/wirePosterCellHovers";
import styles from "./PosterGrid.module.css";

const SVG_SRC = "/motion/bealls-poster-grid.svg";

const PLAYBACK_CLASSES: SvgPlaybackClassNames = {
  isArmed: styles.isArmed,
  isPlaying: styles.isPlaying,
  isHeld: styles.isHeld,
};

type PanelPhase = "armed" | "playing" | "held";

function forEachDescendant(root: ParentNode, fn: (el: Element) => void) {
  root.querySelectorAll("*").forEach(fn);
}

function sanitizeSvgMarkup(markup: string) {
  const patched = markup
    .replace(/\binfinite\b/g, "1")
    .replace(/svg\s*\{\s*overflow:\s*visible\s*;?\s*\}/gi, "svg { overflow: hidden; }")
    .replace(/<svg /, '<svg overflow="hidden" ');
  return scopeSvgIds(patched, "poster-grid");
}

function hasSvgAnimation(el: Element) {
  if (!(el instanceof HTMLElement || el instanceof SVGElement)) return false;
  const computed = getComputedStyle(el);
  return computed.animationName !== "none" && computed.animationDuration !== "0s";
}

function restartAnimationStyles(el: HTMLElement | SVGElement) {
  el.style.setProperty("animation", "none", "important");
  void el.getBoundingClientRect();
  el.style.removeProperty("animation");
  el.style.setProperty("animation-iteration-count", "1", "important");
  el.style.setProperty("animation-fill-mode", "both", "important");
}

function isFullyOffscreen(rect: DOMRect) {
  return rect.bottom <= 0 || rect.top >= window.innerHeight;
}

function clearInlineAnimationOverrides(el: HTMLElement | SVGElement) {
  el.style.removeProperty("opacity");
  el.style.removeProperty("transform");
  el.style.removeProperty("animation");
  el.style.removeProperty("animation-play-state");
  el.style.removeProperty("animation-iteration-count");
  el.style.removeProperty("animation-fill-mode");
}

/** Strip hold commits before probing stylesheet animations (hold sets animation:none !important). */
function clearAllHoldCommits(root: HTMLElement) {
  forEachDescendant(root, (el) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    clearInlineAnimationOverrides(el);
  });
  void root.offsetHeight;
}

function primeSvgPaused(root: HTMLElement) {
  root.classList.remove(
    styles.isPlaying,
    styles.isHeld,
    styles.isArmed,
  );
}

function clearHeldStyles(root: HTMLElement) {
  rearmFromHold(root, PLAYBACK_CLASSES);
}

function armSvgAtFrameZero(root: HTMLElement) {
  primeSvgPaused(root);
  clearAllHoldCommits(root);

  forEachDescendant(root, (el) => {
    if (!hasSvgAnimation(el)) return;
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;

    restartAnimationStyles(el);

    for (const anim of el.getAnimations()) {
      anim.pause();
      try {
        anim.currentTime = 0;
      } catch {
        /* already at 0 */
      }
    }
  });

  root.classList.add(styles.isArmed);
}

function fullResetSvg(root: HTMLElement) {
  armSvgAtFrameZero(root);
}

function warmupSvgStyles(root: HTMLElement) {
  void root.getBoundingClientRect();
  forEachDescendant(root, (el) => {
    if (!hasSvgAnimation(el)) return;
    getComputedStyle(el).animationName;
  });
}

function collectAnimations(root: HTMLElement) {
  const anims: Animation[] = [];
  forEachDescendant(root, (el) => {
    anims.push(...el.getAnimations());
  });
  return anims;
}

function playSvgFromArmedLocal(root: HTMLElement) {
  playSvgFromArmed(root, PLAYBACK_CLASSES);
}

/** Memoized SVG shell — no props that change on scroll, so no re-render on scroll. */
const PosterGridSvg = memo(function PosterGridSvg({
  markup,
  vectorRef,
  reducedMotion,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}) {
  const className = [
    styles.vector,
    reducedMotion ? styles.reducedMotion : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={vectorRef}
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/** Bealls poster grid (154:14786) — inline Figma Motion export, scroll-triggered. */
export function PosterGrid() {
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const vectorRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<PanelPhase>("armed");
  const holdTimerRef = useRef<number | undefined>(undefined);
  const hasResetOffscreenRef = useRef(false);
  const hasExitedCenterRef = useRef(false);
  const wasCenteredRef = useRef(false);
  const svgReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const beginPlayRef = useRef<() => void>(() => {});
  const holdCommittedRef = useRef(false);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  useEffect(() => {
    if (svgMarkup || reducedMotion) return;

    let cancelled = false;

    fetch(SVG_SRC)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load poster grid SVG: ${response.status}`);
        }
        return response.text();
      })
      .then((markup) => {
        if (!cancelled) {
          requestAnimationFrame(() => {
            if (!cancelled) setSvgMarkup(sanitizeSvgMarkup(markup));
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSvgMarkup(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const vector = vectorRef.current;
    if (!panel || !vector || !svgMarkup || reducedMotion) return;

    phaseRef.current = "armed";
    svgReadyRef.current = false;
    pendingPlayRef.current = false;
    pauseSvgAtFrameZero(vector, PLAYBACK_CLASSES);
    vector.classList.add(styles.isPrimed);

    requestAnimationFrame(() => {
      warmupSvgStyles(vector);
      requestAnimationFrame(() => {
        svgReadyRef.current = true;
        if (pendingPlayRef.current && phaseRef.current === "armed") {
          pendingPlayRef.current = false;
          beginPlayRef.current();
        }
      });
    });
  }, [svgMarkup, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || reducedMotion) return;

    const controller = new AbortController();
    wirePosterCellHovers(vector, controller.signal);

    return () => controller.abort();
  }, [svgMarkup, reducedMotion]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !svgMarkup || reducedMotion) return;

    const vector = vectorRef.current;
    if (!vector) return;

    const beginPlay = () => {
      if (!svgReadyRef.current) {
        pendingPlayRef.current = true;
        return;
      }

      if (phaseRef.current !== "armed") return;

      phaseRef.current = "playing";
      holdCommittedRef.current = false;

      playSvgFromArmedLocal(vector);

      const playAnims = collectAnimations(vector);

      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = undefined;
      }

      const commitHold = () => {
        if (phaseRef.current !== "playing") return;
        if (holdCommittedRef.current) return;
        holdCommittedRef.current = true;
        holdTimerRef.current = undefined;

        holdSvgAtEnd(vector, PLAYBACK_CLASSES);
        phaseRef.current = "held";
      };

      if (playAnims.length > 0) {
        Promise.allSettled(playAnims.map((anim) => anim.finished)).then(() => {
          commitHold();
        });
      }

      holdTimerRef.current = window.setTimeout(
        commitHold,
        BEALLS_POSTER_GRID_PANEL.animationDurationMs + 100,
      );
    };

    beginPlayRef.current = beginPlay;

    const resetWhenOffscreen = () => {
      const rect = panel.getBoundingClientRect();
      if (!isFullyOffscreen(rect)) {
        hasResetOffscreenRef.current = false;
        return;
      }
      if (phaseRef.current === "playing") return;
      if (hasResetOffscreenRef.current) return;
      hasResetOffscreenRef.current = true;

      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = undefined;
      }

      fullResetSvg(vector);
      phaseRef.current = "armed";
      hasExitedCenterRef.current = false;
    };

    const checkCenter = () => {
      const centered = isPanelVerticallyCentered(panel);

      if (centered && !wasCenteredRef.current) {
        if (phaseRef.current === "held" && hasExitedCenterRef.current) {
          clearHeldStyles(vector);
          phaseRef.current = "armed";
          hasExitedCenterRef.current = false;
        }

        beginPlay();
      } else if (!centered) {
        hasExitedCenterRef.current = true;
      }

      wasCenteredRef.current = centered;
    };

    const centerObserver = new IntersectionObserver(
      () => {
        checkCenter();
      },
      POSTER_GRID_CENTER_IO,
    );

    const onScroll = () => {
      resetWhenOffscreen();
      checkCenter();
    };

    centerObserver.observe(panel);
    window.addEventListener("scroll", onScroll, { passive: true });
    checkCenter();

    return () => {
      centerObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = undefined;
      }
    };
  }, [svgMarkup, reducedMotion]);

  const panelStyle = {
    aspectRatio: `${BEALLS_POSTER_GRID_PANEL.width} / ${BEALLS_POSTER_GRID_PANEL.height}`,
    background: BEALLS_POSTER_GRID_PANEL.background,
  };

  const media = reducedMotion ? (
    <Image
      className={styles.media}
      src={BEALLS_POSTER_GRID_PANEL.poster}
      alt="Bealls in-store signage"
      width={BEALLS_POSTER_GRID_PANEL.posterWidth}
      height={BEALLS_POSTER_GRID_PANEL.posterHeight}
      sizes="(max-width: 1280px) 100vw, 1280px"
    />
  ) : svgMarkup ? (
    <PosterGridSvg
      markup={svgMarkup}
      vectorRef={vectorRef}
      reducedMotion={false}
    />
  ) : (
    <div className={styles.placeholder} aria-hidden />
  );

  return (
    <WideColumn>
      <Reveal>
        <div ref={panelRef} className={styles.panel} style={panelStyle}>
          <div className={styles.contentFade}>{media}</div>
        </div>
      </Reveal>
    </WideColumn>
  );
}
