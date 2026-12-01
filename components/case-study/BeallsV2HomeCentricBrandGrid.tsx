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
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL,
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
} from "@/lib/bealls/v2/homeCentricBrandGridPanel";
import { applyPanelViewBoxMeet } from "@/lib/bealls/v2/panelSvgFit";
import {
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_EXPORT_SCALE,
  BEALLS_V2_HOME_CENTRIC_BRAND_GRID_VIEWBOX,
} from "@/lib/bealls/v2/panelViewBox";
import { wireBeallsV2HomeCentricBrandGridCellHovers } from "@/lib/bealls/v2/wireHomeCentricBrandGridCellHovers";
import { loadCachedSvg } from "@/lib/motion/loadCachedSvg";
import {
  holdSvgAtEnd,
  playSvgFromArmed,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";
import { primeSvgPanel, waitForSvgAnimations } from "@/lib/motion/primeSvgPanel";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import {
  applySvgClipCornerRadius,
  brandGridCellClipRadius,
} from "@/lib/motion/panelRadius";
import gridStyles from "@/components/motion/panels/HomeCentricBrandGrid.module.css";
import styles from "./BeallsV2BrandGrid.module.css";

const PLAYBACK_CLASSES: SvgPlaybackClassNames = {
  isArmed: gridStyles.isArmed,
  isPlaying: gridStyles.isPlaying,
  isHeld: gridStyles.isHeld,
};

function sanitizeSvgMarkup(markup: string) {
  return applyPanelViewBoxMeet(
    applySvgClipCornerRadius(
      scopeSvgIds(
        markup.replace(/\binfinite\b/g, "1"),
        "bealls-v2-hc-brand-grid",
      ),
      brandGridCellClipRadius(BEALLS_V2_HOME_CENTRIC_BRAND_GRID_EXPORT_SCALE),
      BEALLS_V2_HOME_CENTRIC_BRAND_GRID_CELL_SIZE,
    ),
    BEALLS_V2_HOME_CENTRIC_BRAND_GRID_VIEWBOX,
  );
}

function collectAnimations(root: HTMLElement) {
  return root.getAnimations({ subtree: true });
}

const BrandGridSvg = memo(function BrandGridSvg({
  markup,
  vectorRef,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={vectorRef}
      className={`${gridStyles.brandGrid} ${styles.brandGrid}`}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/** Home Centric KOP brand grid (782:48713) — load SVG and play once when frame mounts. */
export function BeallsV2HomeCentricBrandGrid() {
  const reducedMotion = useReducedMotion();
  // Neighbouring Archive frames mount at rest (no entrance); fixed for this mount.
  const rest = useRef(usePanelRest()).current;
  const vectorRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<"armed" | "playing" | "held">("armed");
  const holdTimerRef = useRef<number | undefined>(undefined);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);

  useEffect(() => {
    if (svgMarkup || reducedMotion) return;

    let cancelled = false;

    loadCachedSvg(BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.svg, sanitizeSvgMarkup)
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
    if (!vector || !svgMarkup || reducedMotion) return;

    phaseRef.current = "armed";
    primeSvgPanel(vector, PLAYBACK_CLASSES, gridStyles.isPrimed);
  }, [svgMarkup, reducedMotion]);

  useLayoutEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || reducedMotion) return;

    const controller = new AbortController();
    wireBeallsV2HomeCentricBrandGridCellHovers(vector, controller.signal);

    return () => controller.abort();
  }, [svgMarkup, reducedMotion]);

  useEffect(() => {
    const vector = vectorRef.current;
    if (!vector || !svgMarkup || reducedMotion) return;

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
        BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.animationDurationMs + 100,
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
  }, [svgMarkup, reducedMotion]);

  return (
    <div
      className={styles.stage}
      style={
        {
          "--frame-kop-grid-aspect": `${BEALLS_V2_HOME_CENTRIC_BRAND_GRID_VIEWBOX.width} / ${BEALLS_V2_HOME_CENTRIC_BRAND_GRID_VIEWBOX.height}`,
        } as CSSProperties
      }
      role="img"
      aria-label="Home Centric key owned parts brand grid"
    >
      {reducedMotion ? (
        <Image
          className={styles.media}
          src={BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.poster}
          alt="Home Centric brand grid"
          width={BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.posterWidth}
          height={BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.posterHeight}
          sizes="(max-width: 1440px) 60vw, 874px"
        />
      ) : svgMarkup ? (
        <BrandGridSvg markup={svgMarkup} vectorRef={vectorRef} />
      ) : null}
    </div>
  );
}
