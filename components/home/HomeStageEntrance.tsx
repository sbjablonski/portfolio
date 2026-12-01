"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";
import { revealNavEntrance } from "@/lib/home/navEntrance";
import styles from "./HomeStageEntrance.module.css";

/** Longest the stage is held back waiting on fonts and images. */
const MAX_WAIT_MS = 6000;

type Phase = "pending" | "entering" | "ready";

/** Client navigations keep the page-shell transition; only a hard load plays this entrance. */
function isRouteEnter() {
  const phase = document.documentElement.dataset.pageTransition;
  return phase === "pending-in" || phase === "in";
}

/** Loads one image now (lazy ones included) and resolves once it is decoded. */
function loadNow(img: HTMLImageElement) {
  img.loading = "eager";
  const loaded = img.complete
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        const done = () => {
          img.removeEventListener("load", done);
          img.removeEventListener("error", done);
          resolve();
        };
        img.addEventListener("load", done);
        img.addEventListener("error", done);
      });
  return loaded.then(() => img.decode()).catch(() => {});
}

/**
 * Holds the home content invisible until its fonts and every image are ready,
 * then fades it in while it settles from a vertical stretch. The pending state
 * is in the server markup, so nothing shows before hydration. Client
 * navigations to `/` skip this and keep the normal page transition.
 */
export function HomeStageEntrance({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("pending");

  // Layout effect: resolves before paint so a client navigation never flashes hidden.
  useLayoutEffect(() => {
    if (isRouteEnter()) setPhase("ready");
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion === null) return;
    if (phase !== "pending") return;

    if (reducedMotion) {
      setPhase("ready");
      revealNavEntrance();
      return;
    }

    let cancelled = false;
    const images = [...stage.querySelectorAll("img")].map(loadNow);
    const ready = Promise.all([document.fonts.ready, ...images]);
    let timer: number | undefined;
    const timeout = new Promise<void>((resolve) => {
      timer = window.setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.race([ready, timeout]).then(() => {
      window.clearTimeout(timer);
      if (!cancelled) setPhase("entering");
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reducedMotion, phase]);

  const phaseClass =
    phase === "pending"
      ? styles.pending
      : phase === "entering"
        ? styles.enter
        : "";

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${phaseClass}`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) revealNavEntrance();
      }}
    >
      {children}
    </div>
  );
}
