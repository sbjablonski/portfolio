"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { wireIntroHeroHovers } from "@/lib/home/wireIntroHeroHovers";
import styles from "./LandingIntro.module.css";

/** Inline Figma Motion SVG + hover replay after the one-shot load play. */
export function LandingIntroStage({ markup }: { markup: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const controller = new AbortController();
    const svg = stage.querySelector("svg");
    const animations = svg
      ? [...svg.querySelectorAll("*")].flatMap((el) => el.getAnimations())
      : [];

    let armed = false;
    const arm = () => {
      if (armed || controller.signal.aborted) return;
      armed = true;
      wireIntroHeroHovers(stage, controller.signal);
    };

    if (!animations.length) {
      arm();
      return () => controller.abort();
    }

    const fallback = window.setTimeout(arm, 2200);
    void Promise.allSettled(animations.map((anim) => anim.finished)).then(() => {
      window.clearTimeout(fallback);
      arm();
    });

    return () => {
      window.clearTimeout(fallback);
      controller.abort();
    };
  }, [markup, reducedMotion]);

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
