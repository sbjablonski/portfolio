"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  CaseStudyScrollGateProvider,
  type CaseStudyScrollGateHandler,
} from "@/components/case-study/CaseStudyScrollGate";
import type { BeallsV2Frame } from "@/lib/bealls/v2/frames";
import {
  preloadFrameWindow,
  preloadInitialFrames,
} from "@/lib/bealls/v2/preloadFrameAssets";
import styles from "./CaseStudyFrameStory.module.css";

const WHEEL_THRESHOLD = 24;
const SWIPE_THRESHOLD = 48;
const COOLDOWN_MS = 280;
const GESTURE_GAP_MS = 90;
const MOUNT_RADIUS = 1;

/** Depth stack only when advancing hero → intro (not the reverse). */
function isHeroToIntroDepth(
  fromId: string | undefined,
  toId: string | undefined,
) {
  return fromId === "hero" && toId === "intro";
}

export type CaseStudyFrameStoryHandle = {
  goTo: (index: number) => boolean;
};

export const CaseStudyFrameStory = forwardRef<
  CaseStudyFrameStoryHandle,
  {
    label: string;
    frames: readonly BeallsV2Frame[];
    /** Open on this shipped index (e.g. after tablet → desktop resize). */
    initialIndex?: number;
    renderFrame?: (frame: BeallsV2Frame, active: boolean) => ReactNode;
    onIndexChange?: (index: number) => void;
    /** Fired when a depth underlay frame id is set or cleared (hero → intro). */
    onUnderlayChange?: (frameId: string | null) => void;
  }
>(function CaseStudyFrameStory(
  { label, frames, initialIndex = 0, renderFrame, onIndexChange, onUnderlayChange },
  ref,
) {
  const [index, setIndex] = useState(() => {
    if (frames.length === 0) return 0;
    const clamped = Math.max(0, Math.min(initialIndex, frames.length - 1));
    return clamped;
  });
  const [outgoingId, setOutgoingId] = useState<string | null>(null);
  const [depthActive, setDepthActive] = useState(false);
  const wheelDeltaRef = useRef(0);
  const lastWheelAtRef = useRef(0);
  const lastAdvanceAtRef = useRef(0);
  const gestureUsedRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollGateRef = useRef<CaseStudyScrollGateHandler | null>(null);
  const count = frames.length;

  const clearDepth = useCallback(() => {
    setOutgoingId(null);
    setDepthActive(false);
  }, []);

  useEffect(() => {
    onUnderlayChange?.(outgoingId);
  }, [outgoingId, onUnderlayChange]);

  const registerScrollGate = useCallback(
    (handler: CaseStudyScrollGateHandler) => {
      scrollGateRef.current = handler;
      return () => {
        if (scrollGateRef.current === handler) scrollGateRef.current = null;
      };
    },
    [],
  );

  const tryScrollGate = useCallback((direction: 1 | -1) => {
    return scrollGateRef.current?.tryAdvance(direction) ?? false;
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return false;
      if (Date.now() - lastAdvanceAtRef.current < COOLDOWN_MS) return false;
      const wrapped = ((next % count) + count) % count;
      if (wrapped === index) return false;

      const fromFrame = frames[index];
      const toFrame = frames[wrapped];
      const useDepth = isHeroToIntroDepth(fromFrame?.id, toFrame?.id);

      lastAdvanceAtRef.current = Date.now();

      if (useDepth && fromFrame) {
        // Keep hero mounted + fully opaque under intro until the next navigation.
        // Clearing on a timer re-applied the default opacity fade and looked like a hero exit.
        setOutgoingId(fromFrame.id);
        setDepthActive(true);
      } else {
        setOutgoingId(null);
        setDepthActive(false);
      }

      setIndex(wrapped);
      onIndexChange?.(wrapped);
      preloadFrameWindow(frames, wrapped, 2);
      return true;
    },
    [count, frames, index, onIndexChange],
  );

  useImperativeHandle(ref, () => ({ goTo }), [goTo]);

  useEffect(() => {
    preloadInitialFrames(frames);
  }, [frames]);

  useEffect(() => {
    preloadFrameWindow(frames, index, 2);
  }, [frames, index]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => () => clearDepth(), [clearDepth]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === "ArrowRight"
      ) {
        event.preventDefault();
        if (!tryScrollGate(1)) goTo(index + 1);
        return;
      }
      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        event.key === "ArrowLeft"
      ) {
        event.preventDefault();
        if (!tryScrollGate(-1)) goTo(index - 1);
      }
    };

    const onWheel = (event: WheelEvent) => {
      const root = rootRef.current;
      if (!root) return;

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
        if (tryScrollGate(1)) {
          lastAdvanceAtRef.current = Date.now();
          gestureUsedRef.current = true;
        } else if (goTo(index + 1)) {
          gestureUsedRef.current = true;
        }
      } else if (wheelDeltaRef.current <= -WHEEL_THRESHOLD) {
        if (tryScrollGate(-1)) {
          lastAdvanceAtRef.current = Date.now();
          gestureUsedRef.current = true;
        } else if (goTo(index - 1)) {
          gestureUsedRef.current = true;
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [goTo, index, tryScrollGate]);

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
    if (delta >= SWIPE_THRESHOLD) {
      if (!tryScrollGate(1)) goTo(index + 1);
    } else if (delta <= -SWIPE_THRESHOLD) {
      if (!tryScrollGate(-1)) goTo(index - 1);
    }
  };

  const mountedIndices = Array.from(
    { length: MOUNT_RADIUS * 2 + 1 },
    (_, offset) => index - MOUNT_RADIUS + offset,
  ).filter((i) => i >= 0 && i < count);

  return (
    <CaseStudyScrollGateProvider register={registerScrollGate}>
      <div
        ref={rootRef}
        className={styles.root}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className={`${styles.stage}${depthActive ? ` ${styles.stageDepth}` : ""}`}
        >
          {mountedIndices.map((frameIndex) => {
            const frame = frames[frameIndex];
            if (!frame) return null;
            const active = frameIndex === index;
            const outgoing = frame.id === outgoingId;

            return (
              <div
                key={frame.id}
                className={[
                  styles.frame,
                  active ? styles.frameActive : "",
                  outgoing ? styles.frameOutgoing : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-hidden={!active}
              >
                {/* Keep outgoing content mounted so hero can recede while intro stacks in. */}
                {renderFrame?.(frame, active || outgoing)}
              </div>
            );
          })}
        </div>
      </div>
    </CaseStudyScrollGateProvider>
  );
});
