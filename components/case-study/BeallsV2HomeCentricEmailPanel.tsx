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
  BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL,
  BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_ASPECT,
  BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX,
} from "@/lib/bealls/v2/homeCentricEmailPanel";
import { sanitizeBeallsV2HomeCentricEmailSvg } from "@/lib/bealls/v2/sanitizeHomeCentricEmailSvg";
import { applyPanelViewBoxMeet } from "@/lib/bealls/v2/panelSvgFit";
import { wireBeallsV2HomeCentricEmailCellHovers } from "@/lib/bealls/v2/wireHomeCentricEmailCellHovers";
import { loadCachedSvg } from "@/lib/motion/loadCachedSvg";
import {
  holdSvgAtEnd,
  playSvgFromArmed,
  type SvgPlaybackClassNames,
} from "@/lib/motion/scrollSvgPlayback";
import { primeSvgPanel, waitForSvgAnimations } from "@/lib/motion/primeSvgPanel";
import { scopeSvgIds } from "@/lib/motion/scopeSvgIds";
import styles from "./BeallsV2EmailPanel.module.css";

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
  return applyPanelViewBoxMeet(
    scopeSvgIds(
      sanitizeBeallsV2HomeCentricEmailSvg(markup),
      "bealls-v2-hc-email",
    ),
    BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX,
  );
}

function collectAnimations(root: HTMLElement) {
  return root.getAnimations({ subtree: true });
}

const EmailSvg = memo(function EmailSvg({
  markup,
  vectorRef,
}: {
  markup: string;
  vectorRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={vectorRef}
      className={styles.email}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
});

/** Bealls Home Centric Applications E-mail (782:55555) — green fades in, then SVG plays once. */
export function BeallsV2HomeCentricEmailPanel() {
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

    loadCachedSvg(BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.svg, sanitizeSvgMarkup)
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
    wireBeallsV2HomeCentricEmailCellHovers(vector, controller.signal);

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
        BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.animationDurationMs + 100,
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
      aria-label="Home Centric email applications"
      style={
        {
          "--email-bg": BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.background,
          "--email-panel-aspect": BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_ASPECT,
          "--email-panel-height-ratio": String(
            BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX.height /
              BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL_VIEWBOX.width,
          ),
        } as CSSProperties
      }
    >
      <div
        className={`${styles.fill}${fillVisible ? ` ${styles.fillVisible}` : ""}`}
        aria-hidden
      />
      <div className={styles.panelStage}>
        {reducedMotion ? (
          <div className={styles.email}>
            <Image
              className={styles.media}
              src={BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.poster}
              alt="Home Centric email mockups"
              width={BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.posterWidth}
              height={BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.posterHeight}
              sizes="100vw"
            />
          </div>
        ) : bgReady && svgMarkup ? (
          <EmailSvg markup={svgMarkup} vectorRef={vectorRef} />
        ) : null}
      </div>
    </div>
  );
}
