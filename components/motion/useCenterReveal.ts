"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView } from "motion/react";
import { useCenteredInView } from "@/components/motion/useCenteredInView";

/**
 * Reveals on center, holds while still in view, hides once scrolled away.
 */
export function useCenterReveal(
  ref: RefObject<HTMLElement | null>,
  {
    centerTolerance = 0.15,
    inViewAmount = 0.2,
  }: {
    centerTolerance?: number;
    inViewAmount?: number;
  } = {},
) {
  const centered = useCenteredInView(ref, centerTolerance);
  const inView = useInView(ref, { amount: inViewAmount });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (centered) {
      setVisible(true);
      return;
    }

    if (!inView) {
      setVisible(false);
    }
  }, [centered, inView]);

  return { centered, visible };
}
