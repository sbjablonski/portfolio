"use client";

import Image from "next/image";
import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import { usePanelRest } from "@/lib/motion/panelRest";
import {
  BEALLS_V2_FLORIDA_POSTER_GRID_PANEL,
  BEALLS_V2_FLORIDA_POSTER_GRID_ASPECT,
  BEALLS_V2_FLORIDA_POSTER_GRID_VIEWBOX,
} from "@/lib/bealls/v2/floridaPosterGridPanel";
import { applyPanelViewBoxFit } from "@/lib/bealls/v2/panelSvgFit";
import { wireBeallsV2FloridaPosterCellHovers } from "@/lib/bealls/v2/wireFloridaPosterCellHovers";
import { loadCachedSvg } from "@/lib/motion/loadCachedSvg";
import {
  holdSvgAtEnd,
  playSvgFromArmed,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";
import { primeSvgPanel, waitForSvgAnimations } from "@/lib/motion/primeSvgPanel";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import panelStageStyles from "./BeallsV2PanelStage.module.css";
import styles from "./BeallsV2PosterGrid.module.css";

const PLAYBACK_CLASSES: SvgPlaybackClassNames = {
  isArmed: styles.isArmed,
  isPlaying: styles.isPlaying,
  isHeld: styles.isHeld,
};

function readBackgroundFadeMs() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--duration-overlay-crossfade")
    .trim();
  if (raw.endsWith("ms")) return Number.parseFloat(raw) || 500;
  if (raw.endsWith("s")) return (Number.parseFloat(raw) || 0.5) * 1000;
  return 500;
}

function sanitizeSvgMarkup(markup: string) {
  let next = markup.replace(/\binfinite\b/g, "1");
  if (!/\sviewBox=/.test(next)) {
    next = next.replace(
      /<svg\b/,
      `<svg viewBox="0 0 ${BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.width} ${BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.height}"`,
    );
  }
  return applyPanelViewBoxFit(
    scopeSvgIds(next, "bealls-v2-florida-posters"),
    BEALLS_V2_FLORIDA_POSTER_GRID_VIEWBOX,
  );
}

function collectAnimations(root: HTMLElement) {
  return root.getAnimations({ subtree: true });
}

const PostersSvg = memo(function PostersSvg({
  markup,
  vectorRef,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={vectorRef}
      className={`${styles.posters} ${panelStageStyles.artboard874}`}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/** Bealls Florida Applications Posters (782:40444) — teal fades in, then SVG plays once. */
export function BeallsV2FloridaPosterGrid() {
  const reducedMotion = useReducedMotion();
  // Neighbouring Archive frames mount at rest (no entrance); fixed for this mount.
  const rest = useRef(usePanelRest()).current;
  const vectorRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<"armed" | "playing" | "held">("armed");
  const holdTimerRef = useRef<number | undefined>(undefined);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);
  const [fillVisible, setFillVisible] = useState(false);
  const [bgReady, setBgReady] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setFillVisible(true);
      setBgReady(true);
      return;
    }

    let fadeTimer: number | undefined;
    const raf = window.requestAnimationFrame(() => {
      setFillVisible(true);
      fadeTimer = window.setTimeout(() => {
        setBgReady(true);
      }, readBackgroundFadeMs());
    });

    return () => {
      window.cancelAnimationFrame(raf);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (svgMarkup || reducedMotion) return;

    let cancelled = false;

    loadCachedSvg(BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.svg, sanitizeSvgMarkup)
      .then((markup) => {
        if (!cancelled) setSvgMarkup(markup);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup(null);
      });

    return () => {
      cancelled = true;
    };
  }, [svgMarkup, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || !bgReady || reducedMotion) return;

    phaseRef.current = "armed";
    primeSvgPanel(vector, PLAYBACK_CLASSES, styles.isPrimed);
  }, [svgMarkup, bgReady, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || !bgReady || reducedMotion) return;

    const controller = new AbortController();
    wireBeallsV2FloridaPosterCellHovers(vector, controller.signal);

    return () => controller.abort();
  }, [svgMarkup, bgReady, reducedMotion]);

  useEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || !bgReady || reducedMotion) return;

    let cancelled = false;

    const beginPlay = () => {
      if (phaseRef.current !== "armed") return;

      phaseRef.current = "playing";
      playSvgFromArmed(vector, PLAYBACK_CLASSES);
      if (rest) holdSvgAtEnd(vector, PLAYBACK_CLASSES);

      const commitHold = () => {
        if (cancelled || phaseRef.current !== "playing") return;
        holdSvgAtEnd(vector, PLAYBACK_CLASSES);
        phaseRef.current = "held";
        holdTimerRef.current = undefined;
      };

      const playAnims = collectAnimations(vector);
      if (playAnims.length > 0) {
        Promise.allSettled(playAnims.map((anim) => anim.finished)).then(() => {
          commitHold();
        });
      }

      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
      }
      holdTimerRef.current = window.setTimeout(
        commitHold,
        BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.animationDurationMs + 100,
      );
    };

    void waitForSvgAnimations(vector).then(() => {
      if (!cancelled) beginPlay();
    });

    return () => {
      cancelled = true;
      if (holdTimerRef.current !== undefined) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = undefined;
      }
    };
  }, [svgMarkup, bgReady, reducedMotion]);

  return (
    <div
      className={styles.stage}
      role="img"
      aria-label="Bealls Florida poster applications"
      style={
        {
          "--posters-bg": BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.background,
          "--poster-grid-aspect": BEALLS_V2_FLORIDA_POSTER_GRID_ASPECT,
        } as CSSProperties
      }
    >
      <div
        className={`${styles.fill}${fillVisible ? ` ${styles.fillVisible}` : ""}`}
        aria-hidden
      />
      <div className={styles.panelStage}>
        {reducedMotion ? (
          <div className={panelStageStyles.artboard874}>
            <Image
              className={styles.media}
              src={BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.poster}
              alt="Bealls Florida poster grid"
              width={BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.posterWidth}
              height={BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.posterHeight}
              sizes="(max-width: 1440px) 60vw, 874px"
            />
          </div>
        ) : bgReady && svgMarkup ? (
          <PostersSvg markup={svgMarkup} vectorRef={vectorRef} />
        ) : null}
      </div>
    </div>
  );
}
