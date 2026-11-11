"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import styles from "./LandingLead.module.css";

/**
 * Sticky intro + Brightspeed card. `--bright-expand` scrubs the card from
 * cols 3–10 to full width, finishing just before the card’s bottom edge
 * enters the viewport. Intro and Brightspeed stack in flow so the next
 * hero sits flush. `data-canvas="site"` flips html/body to the site
 * background once Brightspeed covers the intro.
 */
export function LandingLead({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end 110%"],
  });
  const expand = useTransform(scrollYProgress, (progress) =>
    reducedMotion ? 1 : Math.min(1, Math.max(0, progress)),
  );

  const syncCanvas = () => {
    const lead = ref.current;
    const hero = document.getElementById("home-hero-brightspeed");
    if (!lead || !hero) return;
    if (hero.getBoundingClientRect().top <= 0) {
      lead.dataset.canvas = "site";
    } else {
      delete lead.dataset.canvas;
    }
  };

  useLayoutEffect(() => {
    syncCanvas();
    window.addEventListener("scroll", syncCanvas, { passive: true });
    window.addEventListener("resize", syncCanvas);
    return () => {
      window.removeEventListener("scroll", syncCanvas);
      window.removeEventListener("resize", syncCanvas);
      delete ref.current?.dataset.canvas;
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", syncCanvas);

  return (
    <motion.div
      ref={ref}
      className={styles.lead}
      id="home-landing-lead"
      style={
        reducedMotion
          ? ({ "--bright-expand": 1 } as never)
          : ({ "--bright-expand": expand } as never)
      }
    >
      <div className={styles.pin}>{children}</div>
    </motion.div>
  );
}
