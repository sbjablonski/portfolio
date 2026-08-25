"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./HomeEntrance.module.css";

/** Shared beat: heroes → nav (nameplate + links together) */
export const HOME_ENTRANCE_FADE_MS = 420;
export const HOME_ENTRANCE_STEP_GAP_MS = 140;

type EntrancePhase = "pending" | "heroes" | "ready";

function isRouteEnter() {
  const phase = document.documentElement.dataset.pageTransition;
  return phase === "pending-in" || phase === "in";
}

/**
 * Landing entrance: hero stack fades in on load, then signals the full nav
 * (nameplate + links) via `data-home-entrance` on `<html>`.
 * Client navigations onto `/` skip this — the page shell already plays,
 * and the nav stays put (copy color only).
 */
export function HomeEntrance({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  // Always start pending so SSR + hydration match; layout effect may skip.
  const [phase, setPhase] = useState<EntrancePhase>("pending");

  useLayoutEffect(() => {
    if (reducedMotion || isRouteEnter()) {
      setPhase("ready");
      document.documentElement.dataset.homeEntrance = "ready";
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isRouteEnter()) {
      document.documentElement.dataset.homeEntrance = "ready";
      return () => {
        delete document.documentElement.dataset.homeEntrance;
      };
    }

    document.documentElement.dataset.homeEntrance = "pending";

    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setPhase("heroes");
        document.documentElement.dataset.homeEntrance = "heroes";
      }, 40),
    );

    timers.push(
      window.setTimeout(() => {
        setPhase("ready");
        document.documentElement.dataset.homeEntrance = "ready";
      }, 40 + HOME_ENTRANCE_FADE_MS + HOME_ENTRANCE_STEP_GAP_MS),
    );

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
      delete document.documentElement.dataset.homeEntrance;
    };
  }, [reducedMotion]);

  return (
    <motion.div
      className={styles.heroes}
      initial={false}
      animate={{ opacity: phase === "pending" ? 0 : 1 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: HOME_ENTRANCE_FADE_MS / 1000,
              ease: [0.25, 0.1, 0.25, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
}
