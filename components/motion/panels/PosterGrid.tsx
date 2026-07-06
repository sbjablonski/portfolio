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
import {
  BEALLS_POSTER_GRID_PANEL,
  POSTER_GRID_CENTER_IO,
} from "@/lib/bealls/posterGridPanel";
import styles from "./PosterGrid.module.css";

const SVG_SRC = "/motion/bealls-poster-grid.svg";

type PanelPhase = "armed" | "playing" | "held";

function forEachDescendant(root: ParentNode, fn: (el: Element) => void) {
  root.querySelectorAll("*").forEach(fn);
}

function sanitizeSvgMarkup(markup: string) {
  return markup.replace(/\binfinite\b/g, "1");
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
  el.style.setProperty("animation-fill-mode", "forwards", "important");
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
  root.classList.remove(styles.isPlaying, styles.isHeld);
}

function clearHeldStyles(root: HTMLElement) {
  primeSvgPaused(root);
  clearAllHoldCommits(root);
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

function playSvgOnce(root: HTMLElement) {
  root.classList.remove(styles.isHeld);
  clearAllHoldCommits(root);

  forEachDescendant(root, (el) => {
    if (!hasSvgAnimation(el)) return;
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    restartAnimationStyles(el);
  });

  root.classList.add(styles.isPlaying);

  forEachDescendant(root, (el) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    for (const anim of el.getAnimations()) {
      try {
        anim.currentTime = 0;
        anim.play();
      } catch {
        /* not ready */
      }
    }
  });
}

function holdSvgAtEndFrame(root: HTMLElement) {
  const animatedEls: (HTMLElement | SVGElement)[] = [];

  forEachDescendant(root, (el) => {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) return;
    if (!hasSvgAnimation(el) && el.getAnimations().length === 0) return;
    animatedEls.push(el);
  });

  for (const el of animatedEls) {
    for (const anim of el.getAnimations()) {
      try {
        if (anim.playState !== "finished") {
          anim.finish();
        }
      } catch {
        anim.pause();
      }
    }
  }

  void root.offsetHeight;

  for (const el of animatedEls) {
    const endState = getComputedStyle(el);
    el.style.setProperty("opacity", endState.opacity, "important");
    if (parseFloat(endState.opacity) > 0) {
      el.removeAttribute("opacity");
    }
    if (endState.transform !== "none") {
      el.style.setProperty("transform", endState.transform, "important");
    }
    el.style.setProperty("animation", "none", "important");
  }

  root.classList.remove(styles.isPlaying);
  root.classList.add(styles.isHeld);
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
          setSvgMarkup(sanitizeSvgMarkup(markup));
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
    primeSvgPaused(vector);

    requestAnimationFrame(() => {
      warmupSvgStyles(vector);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          svgReadyRef.current = true;
          if (pendingPlayRef.current && phaseRef.current === "armed") {
            pendingPlayRef.current = false;
            beginPlayRef.current();
          }
        });
      });
    });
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
      playSvgOnce(vector);

      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = undefined;
      }

      const commitHold = () => {
        if (phaseRef.current !== "playing") return;
        if (holdCommittedRef.current) return;
        holdCommittedRef.current = true;
        holdTimerRef.current = undefined;

        holdSvgAtEndFrame(vector);
        phaseRef.current = "held";
      };

      const playAnims = collectAnimations(vector);
      Promise.allSettled(playAnims.map((anim) => anim.finished)).then(() => {
        commitHold();
      });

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

    const centerObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (phaseRef.current === "held" && hasExitedCenterRef.current) {
            clearHeldStyles(vector);
            phaseRef.current = "armed";
            hasExitedCenterRef.current = false;
          }

          beginPlay();
        } else {
          hasExitedCenterRef.current = true;
        }
      },
      POSTER_GRID_CENTER_IO,
    );

    const onScroll = () => {
      resetWhenOffscreen();
    };

    centerObserver.observe(panel);
    window.addEventListener("scroll", onScroll, { passive: true });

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
    <Image
      className={styles.media}
      src={BEALLS_POSTER_GRID_PANEL.poster}
      alt=""
      aria-hidden
      width={BEALLS_POSTER_GRID_PANEL.posterWidth}
      height={BEALLS_POSTER_GRID_PANEL.posterHeight}
      sizes="(max-width: 1280px) 100vw, 1280px"
    />
  );

  return (
    <WideColumn>
      <div ref={panelRef} className={styles.panel} style={panelStyle}>
        <div className={styles.contentFade}>{media}</div>
      </div>
    </WideColumn>
  );
}
