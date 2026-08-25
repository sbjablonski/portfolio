"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { ArchiveStoryFrame, ArchiveStoryMeta } from "@/lib/archive/content";
import { MetaRow } from "@/components/case-study/MetaRow";
import styles from "./ArchiveStory.module.css";

const WHEEL_THRESHOLD = 24;
const SWIPE_THRESHOLD = 48;
const COOLDOWN_MS = 280;
const GESTURE_GAP_MS = 90;

export function ArchiveStory({
  label,
  frames,
  meta,
  close,
}: {
  label: string;
  frames: readonly ArchiveStoryFrame[];
  meta?: ArchiveStoryMeta;
  close?: ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const wheelDeltaRef = useRef(0);
  const lastWheelAtRef = useRef(0);
  const lastAdvanceAtRef = useRef(0);
  const gestureUsedRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const count = frames.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return false;
      if (Date.now() - lastAdvanceAtRef.current < COOLDOWN_MS) return false;
      const wrapped = ((next % count) + count) % count;
      if (wrapped === index) return false;
      lastAdvanceAtRef.current = Date.now();
      setIndex(wrapped);
      return true;
    },
    [count, index],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === "ArrowRight"
      ) {
        event.preventDefault();
        goTo(index + 1);
        return;
      }
      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        event.key === "ArrowLeft"
      ) {
        event.preventDefault();
        goTo(index - 1);
      }
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const now = Date.now();

      if (now - lastWheelAtRef.current > GESTURE_GAP_MS) {
        gestureUsedRef.current = false;
        wheelDeltaRef.current = 0;
      }
      lastWheelAtRef.current = now;

      if (now - lastAdvanceAtRef.current < COOLDOWN_MS) {
        gestureUsedRef.current = true;
        return;
      }

      if (gestureUsedRef.current) return;

      const delta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;

      wheelDeltaRef.current += delta;
      if (wheelDeltaRef.current >= WHEEL_THRESHOLD) {
        if (goTo(index + 1)) gestureUsedRef.current = true;
      } else if (wheelDeltaRef.current <= -WHEEL_THRESHOLD) {
        if (goTo(index - 1)) gestureUsedRef.current = true;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [goTo, index]);

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current =
      touch == null ? null : { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (start == null) return;

    const end = event.changedTouches[0];
    if (end == null) return;

    const dx = start.x - end.clientX;
    const dy = start.y - end.clientY;
    const delta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (delta >= SWIPE_THRESHOLD) goTo(index + 1);
    else if (delta <= -SWIPE_THRESHOLD) goTo(index - 1);
  };

  const prevFrame = count > 1 ? frames[(index - 1 + count) % count] : null;
  const nextFrame = count > 1 ? frames[(index + 1) % count] : null;

  return (
    <div
      className={styles.root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {meta || close ? (
        <div className={styles.chrome}>
          {meta ? (
            <div className={styles.meta}>
              <MetaRow {...meta} bare />
            </div>
          ) : null}
          {close}
        </div>
      ) : null}
      <div className={styles.stageWrap}>
        {prevFrame ? (
          <button
            type="button"
            className={`${styles.stage} ${styles.peek} ${styles.peekPrev}`}
            onClick={() => goTo(index - 1)}
            aria-label="Previous"
          >
            <Image
              className={styles.image}
              src={prevFrame.src}
              alt=""
              width={prevFrame.width}
              height={prevFrame.height}
              sizes="52vw"
              draggable={false}
            />
          </button>
        ) : null}
        <div className={styles.stage}>
          {frames.map((frame, frameIndex) => (
            <div
              className={`${styles.frame}${frameIndex === index ? ` ${styles.frameActive}` : ""}`}
              key={frame.src}
              aria-hidden={frameIndex !== index}
            >
              <Image
                className={styles.image}
                src={frame.src}
                alt={frameIndex === index ? label : ""}
                width={frame.width}
                height={frame.height}
                sizes="52vw"
                draggable={false}
                priority={frameIndex === 0}
              />
            </div>
          ))}
        </div>
        {nextFrame ? (
          <button
            type="button"
            className={`${styles.stage} ${styles.peek} ${styles.peekNext}`}
            onClick={() => goTo(index + 1)}
            aria-label="Next"
          >
            <Image
              className={styles.image}
              src={nextFrame.src}
              alt=""
              width={nextFrame.width}
              height={nextFrame.height}
              sizes="52vw"
              draggable={false}
            />
          </button>
        ) : null}
      </div>
      <div className={styles.caption} aria-live="polite">
        {frames.map((frame, frameIndex) => (
          <p
            className={`${styles.captionText}${frameIndex === index ? ` ${styles.captionTextActive}` : ""}`}
            key={`${frame.src}-caption`}
            aria-hidden={frameIndex !== index}
          >
            {frame.description}
          </p>
        ))}
      </div>
    </div>
  );
}
