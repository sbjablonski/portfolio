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
  FLORIDA_POSTER_MOCKUPS_CENTER_IO,
  FLORIDA_POSTER_MOCKUPS_PANEL,
} from "@/lib/bealls/florida/posterMockupsPanel";
import { wireFloridaPosterMockupsCellHovers } from "@/lib/bealls/wireFloridaPosterMockupsCellHovers";
import { isPanelVerticallyCentered } from "@/lib/motion/panelCenter";
import {
  holdSvgAtEnd,
  pauseSvgAtFrameZero,
  playSvgFromArmed,
  rearmFromHold,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import styles from "./FloridaPosterMockups.module.css";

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
  return scopeSvgIds(patched, "florida-poster-mockups");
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

const PosterMockupsSvg = memo(function PosterMockupsSvg({
  markup,
  vectorRef,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={vectorRef}
      className={styles.vector}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/** Bealls Florida poster mockups — inline Figma Motion export, scroll-triggered. */
export function FloridaPosterMockups() {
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

    fetch(FLORIDA_POSTER_MOCKUPS_PANEL.svg)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load Florida poster mockups SVG: ${response.status}`);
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
    wireFloridaPosterMockupsCellHovers(vector, controller.signal);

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
        FLORIDA_POSTER_MOCKUPS_PANEL.animationDurationMs + 100,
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
      FLORIDA_POSTER_MOCKUPS_CENTER_IO,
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
    aspectRatio: `${FLORIDA_POSTER_MOCKUPS_PANEL.width} / ${FLORIDA_POSTER_MOCKUPS_PANEL.height}`,
    background: FLORIDA_POSTER_MOCKUPS_PANEL.background,
  };

  const media = reducedMotion ? (
    <Image
      className={styles.media}
      src={FLORIDA_POSTER_MOCKUPS_PANEL.poster}
      alt="Bealls Florida in-store poster mockups"
      width={FLORIDA_POSTER_MOCKUPS_PANEL.posterWidth}
      height={FLORIDA_POSTER_MOCKUPS_PANEL.posterHeight}
      sizes="(max-width: 1280px) 100vw, 1280px"
    />
  ) : svgMarkup ? (
    <PosterMockupsSvg markup={svgMarkup} vectorRef={vectorRef} />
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
