"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./ShowcaseCarousel.module.css";
import { FullBleed } from "@/components/layout/FullBleed";
import { Reveal } from "@/components/motion/Reveal";

export type CarouselSlide = {
  src: string;
  width: number;
  height: number;
  /** Figma frame width at the 1440 canvas; defaults to 752px. */
  designWidth?: number;
};

/** Width of one slide set in px, measured from the DOM. */
function measureSetWidth(scroller: HTMLElement) {
  const set = scroller.querySelector<HTMLElement>(`.${styles.set}`);
  return set?.offsetWidth ?? 0;
}

/** Figma default: center the middle slide in the viewport. */
function initialScrollLeft(scroller: HTMLElement, setWidth: number, centerIndex = 1) {
  const set = scroller.querySelector<HTMLElement>(`.${styles.set}`);
  if (!set) return setWidth;

  const slides = set.querySelectorAll<HTMLElement>(`.${styles.slide}`);
  const centerSlide = slides[centerIndex];
  if (!centerSlide) return setWidth;

  const centerOffset = centerSlide.offsetLeft;
  const centerWidth = centerSlide.offsetWidth;

  return (
    setWidth + centerOffset - (scroller.clientWidth - centerWidth) / 2
  );
}

/** Logical slide index nearest the viewport center (peeks stay dimmed). */
function findCenteredSlideIndex(scroller: HTMLElement): number | null {
  const slides = [
    ...scroller.querySelectorAll<HTMLElement>(`.${styles.slide}`),
  ];
  if (!slides.length) return null;

  const scrollerRect = scroller.getBoundingClientRect();
  const viewportCenter = scrollerRect.left + scrollerRect.width / 2;

  let bestIndex: number | null = null;
  let bestDist = Infinity;

  for (const slide of slides) {
    const rect = slide.getBoundingClientRect();
    const dist = Math.abs(rect.left + rect.width / 2 - viewportCenter);
    if (dist < bestDist) {
      bestDist = dist;
      const parsed = Number.parseInt(slide.dataset.slideIndex ?? "", 10);
      bestIndex = Number.isFinite(parsed) ? parsed : null;
    }
  }

  return bestIndex;
}

/**
 * Full-bleed horizontal carousel (Figma 1440×428 viewport, 752px slides).
 * User scrolls/drags; content is tripled and scroll position wraps seamlessly.
 */
export function ShowcaseCarousel({
  slides,
  alt,
  viewportHeight = 428,
  framed = true,
  autoScrollOnHover = false,
}: {
  slides: readonly CarouselSlide[];
  alt: string;
  /** Viewport height in Figma px at the 1440 canvas (Florida uses 423). */
  viewportHeight?: number;
  /** Wrap in FullBleed + Reveal. Overlay carousels pass false. */
  framed?: boolean;
  /** Auto-scroll horizontally on hover (Archive-style loop). */
  autoScrollOnHover?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const isAdjustingRef = useRef(false);
  const hoveringRef = useRef(false);
  const reducedMotionRef = useRef(false);
  /** Logical index so every clone of the focused slide stays at full opacity. */
  const [activeSlideIndex, setActiveSlideIndex] = useState(() =>
    slides.length > 1 ? 1 : 0,
  );
  const activeSlideIndexRef = useRef(activeSlideIndex);
  activeSlideIndexRef.current = activeSlideIndex;

  const syncActiveSlide = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const next = findCenteredSlideIndex(scroller);
    if (next != null && next !== activeSlideIndexRef.current) {
      setActiveSlideIndex(next);
    }
  };

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const applyLayout = (resetScroll: boolean) => {
      const setWidth = measureSetWidth(scroller);
      if (!setWidth) return;

      setWidthRef.current = setWidth;

      if (resetScroll) {
        isAdjustingRef.current = true;
        scroller.scrollLeft = initialScrollLeft(scroller, setWidth);
        isAdjustingRef.current = false;
      }

      syncActiveSlide();
      requestAnimationFrame(syncActiveSlide);
    };

    applyLayout(true);

    const observer = new ResizeObserver(() => applyLayout(false));
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [slides]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onScroll = () => {
      if (isAdjustingRef.current) return;

      const setWidth = setWidthRef.current;
      if (!setWidth) return;

      if (scroller.scrollLeft >= setWidth * 2) {
        isAdjustingRef.current = true;
        scroller.scrollLeft -= setWidth;
        isAdjustingRef.current = false;
        syncActiveSlide();
        return;
      }

      if (scroller.scrollLeft <= 0) {
        isAdjustingRef.current = true;
        scroller.scrollLeft += setWidth;
        isAdjustingRef.current = false;
        syncActiveSlide();
        return;
      }

      syncActiveSlide();
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [slides]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useEffect(() => {
    if (!autoScrollOnHover) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;

    const onEnter = () => {
      hoveringRef.current = true;
    };
    const onLeave = () => {
      hoveringRef.current = false;
    };

    scroller.addEventListener("mouseenter", onEnter);
    scroller.addEventListener("mouseleave", onLeave);

    let raf = 0;
    const tick = () => {
      if (
        hoveringRef.current &&
        !reducedMotionRef.current &&
        !isAdjustingRef.current
      ) {
        scroller.scrollLeft += 0.75;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener("mouseenter", onEnter);
      scroller.removeEventListener("mouseleave", onLeave);
    };
  }, [autoScrollOnHover, slides]);

  const viewport = (
    <div
      ref={scrollerRef}
      className={styles.viewport}
      style={
        {
          "--carousel-viewport-height": `${viewportHeight}px`,
        } as React.CSSProperties
      }
      role="region"
      aria-label={alt}
      tabIndex={0}
    >
      <div className={styles.track}>
        {[0, 1, 2].map((setIndex) => (
          <div
            className={styles.set}
            key={setIndex}
            aria-hidden={setIndex !== 1 ? true : undefined}
          >
            {slides.map((slide, slideIndex) => {
              const isActive = slideIndex === activeSlideIndex;
              const isAccessible = setIndex === 1 && isActive;
              return (
                <div
                  className={styles.slide}
                  key={`${setIndex}-${slide.src}`}
                  data-slide-index={String(slideIndex)}
                  data-active={isActive ? "true" : "false"}
                  style={
                    slide.designWidth
                      ? ({
                          "--slide-design-width": `${slide.designWidth}px`,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  <Image
                    className={styles.image}
                    src={slide.src}
                    alt={isAccessible ? alt : ""}
                    width={slide.width}
                    height={slide.height}
                    sizes="52vw"
                    draggable={false}
                    aria-hidden={isAccessible ? undefined : true}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  if (!framed) return viewport;

  return (
    <FullBleed>
      <Reveal>{viewport}</Reveal>
    </FullBleed>
  );
}
