"use client";

import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

/** Scroll speed (px/s) that counts as full speed. */
const FULL_SPEED_PX_PER_S = 1400;
/** Time constant for smoothing the measured scroll speed. */
const SPEED_SMOOTHING_S = 0.06;
/** Time constant for the anchor easing between top and bottom. */
const ORIGIN_SMOOTHING_S = 0.07;
/** Stretch spring: critically damped, so it never rings or skids. */
const STRETCH_STIFFNESS = 120;
const STRETCH_DAMPING = 22;
/** Squash spring (arriving at the top): a quick dip that eases back. */
const SQUASH_STIFFNESS = 160;
const SQUASH_DAMPING = 25;
/** Smallest share of the full squash used when arriving at the top slowly. */
const SQUASH_MIN_FORCE = 0.4;
/**
 * Extra dip per unit of stretch still on screen at arrival: the stretch is still
 * decaying while the dip peaks, so this makes the total land on the squash token.
 */
const STRETCH_CARRYOVER = 1.6;
/** Longest physics step; keeps the springs stable if frames are dropped. */
const MAX_STEP_S = 0.05;

/**
 * Stretches the element's text vertically while the page scrolls, scaled by scroll
 * speed. Speed is measured every frame and drives a critically damped spring, so
 * the text accelerates and decelerates continuously — nothing restarts or holds
 * when scrolling stops. The anchor flips with scroll direction: at the bottom
 * scrolling down (text stretches up), at the top scrolling up (text stretches down).
 * Reaching the very top of the page adds a quick squash (deeper the faster it
 * arrives) against the top edge.
 *
 * Writes `--nav-text-stretch` (scaleY), `--nav-text-origin` (transform-origin Y)
 * and `--nav-text-smear` (0–1 distance from rest, for the blur) on the element.
 * Peak and squash come from `--scale-nav-text-stretch` / `--scale-nav-text-squash`.
 */
export function useNavTextStretch(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || reducedMotion) return;

    const rootStyle = getComputedStyle(document.documentElement);
    const peak = Number.parseFloat(
      rootStyle.getPropertyValue("--scale-nav-text-stretch"),
    );
    const squash = Number.parseFloat(
      rootStyle.getPropertyValue("--scale-nav-text-squash"),
    );
    if (!Number.isFinite(peak) || peak <= 1) return;
    const squashDepth = Number.isFinite(squash) && squash < 1 ? 1 - squash : 0;
    // Full smear at the largest swing from rest (stretch peak or deepest squash).
    const swing = Math.max(peak - 1, squashDepth);

    // Stretch spring state (1 = rest) and squash offset spring state (0 = rest).
    let stretch = 1;
    let stretchVel = 0;
    let dip = 0;
    let dipVel = 0;
    /** 0 = anchored at the top (pulls down), 1 = anchored at the bottom (pulls up). */
    let origin = 0;
    let originTarget = 0;
    let speed = 0;

    let lastY = window.scrollY;
    let lastTime = 0;
    let raf = 0;

    const spring = (
      x: number,
      v: number,
      target: number,
      k: number,
      c: number,
      dt: number,
    ): [number, number] => {
      // Two sub-steps of semi-implicit Euler keep the spring stable at 30fps.
      const h = dt / 2;
      for (let i = 0; i < 2; i++) {
        v += (k * (target - x) - c * v) * h;
        x += v * h;
      }
      return [x, v];
    };

    const write = () => {
      const scale = Math.max(0.5, stretch + dip);
      el.style.setProperty("--nav-text-stretch", scale.toFixed(3));
      el.style.setProperty("--nav-text-origin", `${(origin * 100).toFixed(1)}%`);
      el.style.setProperty(
        "--nav-text-smear",
        Math.min(1, Math.abs(scale - 1) / swing).toFixed(3),
      );
    };

    const frame = (now: number) => {
      const elapsed = Math.max(0.001, (now - lastTime) / 1000);
      const dt = Math.min(MAX_STEP_S, elapsed);
      lastTime = now;

      const y = window.scrollY;
      const dy = y - lastY;
      const arrivedAtTop = y <= 0 && lastY > 0;
      lastY = y;

      // Measured speed (px/s), smoothed so batched or uneven frames don't jitter.
      const instant = Math.abs(dy) / elapsed;
      speed += (instant - speed) * (1 - Math.exp(-elapsed / SPEED_SMOOTHING_S));

      if (Math.abs(dy) >= 1) originTarget = dy < 0 ? 0 : 1;

      if (arrivedAtTop && squashDepth > 0) {
        // Impulse into the dip spring: critically damped, so velocity v0 gives a
        // dip of v0 / (ω·e). Add the stretch still on screen so it nets to the depth.
        const force = Math.min(1, Math.max(instant, speed) / FULL_SPEED_PX_PER_S);
        const depth =
          squashDepth * Math.max(SQUASH_MIN_FORCE, force) +
          Math.max(0, stretch - 1) * STRETCH_CARRYOVER;
        const omega = Math.sqrt(SQUASH_STIFFNESS);
        dipVel = -depth * omega * Math.E;
        originTarget = 0;
      }

      const drive = Math.min(1, speed / FULL_SPEED_PX_PER_S);
      [stretch, stretchVel] = spring(
        stretch,
        stretchVel,
        1 + (peak - 1) * drive,
        STRETCH_STIFFNESS,
        STRETCH_DAMPING,
        dt,
      );
      [dip, dipVel] = spring(dip, dipVel, 0, SQUASH_STIFFNESS, SQUASH_DAMPING, dt);
      origin += (originTarget - origin) * (1 - Math.exp(-elapsed / ORIGIN_SMOOTHING_S));

      const settled =
        speed < 1 &&
        Math.abs(stretch - 1) < 0.0005 &&
        Math.abs(stretchVel) < 0.005 &&
        Math.abs(dip) < 0.0005 &&
        Math.abs(dipVel) < 0.005;

      if (settled) {
        stretch = 1;
        stretchVel = 0;
        dip = 0;
        dipVel = 0;
        speed = 0;
        write();
        raf = 0;
        return;
      }

      write();
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      if (raf) return;
      lastTime = performance.now() - 16;
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      el.style.removeProperty("--nav-text-stretch");
      el.style.removeProperty("--nav-text-origin");
      el.style.removeProperty("--nav-text-smear");
    };
  }, [ref, enabled, reducedMotion]);
}
