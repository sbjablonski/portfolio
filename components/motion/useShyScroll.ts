"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const TOP_REVEAL_THRESHOLD = 8;
const DIRECTION_DELTA = 8;

/** Matches `--duration-grid-cell-hover` / `--duration-nav-shy` (0.5s). */
const NAV_SHY_LOCK_MS = 500;

/**
 * Hides on scroll down, reveals on scroll up. Always visible near page top.
 *
 * Collapsing sticky height shifts layout and can fire reverse scroll deltas —
 * lock direction changes for the transition so the bar can't stall mid-way.
 */
export function useShyScroll() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const visibleRef = useRef(true);
  const lockedUntilRef = useRef(0);
  const resyncTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      visibleRef.current = true;
      setVisible(true);
      return;
    }

    lastScrollY.current = window.scrollY;

    const clearResync = () => {
      if (resyncTimerRef.current !== null) {
        window.clearTimeout(resyncTimerRef.current);
        resyncTimerRef.current = null;
      }
    };

    const applyVisible = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      setVisible(next);
      lockedUntilRef.current = performance.now() + NAV_SHY_LOCK_MS;
      clearResync();
      // After height settles, drop layout-shift delta so it isn't read as intent.
      resyncTimerRef.current = window.setTimeout(() => {
        resyncTimerRef.current = null;
        lastScrollY.current = window.scrollY;
      }, NAV_SHY_LOCK_MS);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      if (currentY <= TOP_REVEAL_THRESHOLD) {
        applyVisible(true);
        return;
      }

      if (performance.now() < lockedUntilRef.current) {
        return;
      }

      if (delta > DIRECTION_DELTA) {
        applyVisible(false);
      } else if (delta < -DIRECTION_DELTA) {
        applyVisible(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearResync();
    };
  }, [reducedMotion]);

  return visible;
}
