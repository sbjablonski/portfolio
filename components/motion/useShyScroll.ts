"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const TOP_REVEAL_THRESHOLD = 8;
const DIRECTION_DELTA = 4;

/** Hides on scroll down, reveals on scroll up. Always visible near page top. */
export function useShyScroll() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY <= TOP_REVEAL_THRESHOLD) {
        setVisible(true);
      } else if (delta > DIRECTION_DELTA) {
        setVisible(false);
      } else if (delta < -DIRECTION_DELTA) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  return visible;
}
