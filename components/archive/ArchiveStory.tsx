"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { ArchiveStoryFrame, ArchiveStoryMeta } from "@/lib/archive/content";
import { preloadFrameWindow } from "@/lib/case-study/preloadFrameAssets";
import { ArchiveLiveFrame, archiveLiveSvgs } from "./ArchiveLiveFrame";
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

  // Warm the motion panels around the active frame so each plays on arrival.
  useEffect(() => {
    preloadFrameWindow(
      frames.map((frame) => ({
        panelSvgs: frame.live ? archiveLiveSvgs(frame.live) : [],
      })),
      index,
      2,
    );
  }, [frames, index]);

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
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === "ArrowRight" ||
        key === "s" ||
        key === "d"
      ) {
        event.preventDefault();
        goTo(index + 1);
        return;
      }
      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        event.key === "ArrowLeft" ||
        key === "w" ||
        key === "a"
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

  // Each frame sits on a shared track at a signed step offset from the active
  // one (wrapping the short way round). Steps beyond ±2 park off-screen and
  // hidden so a wrap never sweeps across the stage.
  const half = Math.floor(count / 2);
  const offsets = frames.map(
    (_, frameIndex) => ((frameIndex - index + count + half) % count) - half,
  );
  const hasPrev = offsets.includes(-1);
  const hasNext = offsets.includes(1);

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
        <div className={styles.stage}>
          {frames.map((frame, frameIndex) => {
            const offset = offsets[frameIndex];
            const step = Math.max(-2, Math.min(2, offset));
            const active = frameIndex === index;
            const frameStyle = {
              "--frame-step": step,
              ...(frame.fit === "kop" && frame.plate
                ? frame.plate.startsWith("/")
                  ? {
                      "--frame-kop-plate": `url("${frame.plate}")`,
                      // Avoid Brightspeed yellow flashing through under an image plate.
                      "--frame-kop-bg": "transparent",
                    }
                  : { "--frame-kop-bg": frame.plate }
                : null),
              ...(frame.fit === "kop" && frame.kopBox
                ? {
                    "--frame-kop-left": frame.kopBox.left,
                    "--frame-kop-top": frame.kopBox.top,
                    "--frame-kop-width": frame.kopBox.width,
                    "--frame-kop-height": frame.kopBox.height,
                  }
                : null),
            } as unknown as React.CSSProperties;
            return (
              <div
                className={`${styles.frame}${frame.fit === "kop" ? ` ${styles.frameKop}` : ""}${active ? ` ${styles.frameActive}` : ""}${Math.abs(offset) === 1 ? ` ${styles.framePeek}` : ""}${Math.abs(offset) > 2 ? ` ${styles.frameFar}` : ""}`}
                style={frameStyle}
                key={frame.src}
                aria-hidden={!active}
              >
                {frame.live ? (
                  <ArchiveLiveFrame
                    kind={frame.live}
                    active={active}
                    near={Math.abs(offset) <= 2}
                  />
                ) : (
                  <Image
                    className={styles.image}
                    src={frame.src}
                    alt={active ? label : ""}
                    width={frame.width}
                    height={frame.height}
                    sizes="(max-width: 1024px) 90vw, min(960px, 70vw)"
                    quality={90}
                    draggable={false}
                    priority={frameIndex === 0}
                  />
                )}
              </div>
            );
          })}
        </div>
        {hasPrev ? (
          <button
            type="button"
            className={`${styles.peek} ${styles.peekPrev}`}
            onClick={() => goTo(index - 1)}
            aria-label="Previous"
          />
        ) : null}
        {hasNext ? (
          <button
            type="button"
            className={`${styles.peek} ${styles.peekNext}`}
            onClick={() => goTo(index + 1)}
            aria-label="Next"
          />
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
