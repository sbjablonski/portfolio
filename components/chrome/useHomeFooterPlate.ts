"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Home footer plate helpers: when the fixed plate should accept pointer
 * events / leave the a11y tree, and a snap-visible fallback when scroll-driven
 * animations are unavailable or reduced-motion is on.
 */
export function useHomeFooterPlate(enabled: boolean) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [fallbackVisible, setFallbackVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "view()");
    const useFallback = reduceMotion || !supportsViewTimeline;

    const update = () => {
      const rect = sentinel.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when sentinel top is at the viewport bottom; 1 when it reaches the top.
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      // Matches plate scrub (entry 35% → 100%) — interactive near the end of fade.
      setInteractive(progress >= 0.85);
      if (useFallback) {
        setFallbackVisible(progress >= 0.35);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      setInteractive(false);
      setFallbackVisible(false);
    };
  }, [enabled]);

  return { sentinelRef, interactive, fallbackVisible };
}
