"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  useCaseStudyScrollGate,
  type CaseStudyScrollGateHandler,
} from "@/components/case-study/CaseStudyScrollGate";
import type { CarouselSlide } from "@/components/case-study/ShowcaseCarousel";
import { BEALLS_V2_ARTBOARD } from "@/lib/bealls/v2/layout";
import styles from "./BeallsV2FadeCarousel.module.css";

/** Figma default: middle slide is the hero on entry. */
const INITIAL_SLIDE_INDEX = 1;

/**
 * Bealls v2 carousel — Archive overlay behavior:
 * center image crossfades; left/right peeks sit off-stage at lower opacity.
 * Click peeks or scroll while hovered to advance (loops). Off hover, page scroll advances the frame.
 */
export function BeallsV2FadeCarousel({
  slides,
  alt,
  viewportHeight = 400,
}: {
  slides: readonly CarouselSlide[];
  alt: string;
  viewportHeight?: number;
}) {
  const count = slides.length;
  const [activeIndex, setActiveIndex] = useState(INITIAL_SLIDE_INDEX);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const hoveringRef = useRef(false);

  useEffect(() => {
    setActiveIndex(INITIAL_SLIDE_INDEX);
  }, [slides]);

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return false;
      const wrapped = ((next % count) + count) % count;
      if (wrapped === activeIndexRef.current) return false;
      setActiveIndex(wrapped);
      return true;
    },
    [count],
  );

  const tryAdvance = useCallback<CaseStudyScrollGateHandler["tryAdvance"]>(
    (direction) => {
      // Off hover: do not consume — frame story advances.
      if (!hoveringRef.current) return false;
      // On hover: advance slide and loop.
      return goTo(activeIndexRef.current + direction);
    },
    [goTo],
  );

  const scrollGate = useMemo(
    () => ({
      tryAdvance,
    }),
    [tryAdvance],
  );

  useCaseStudyScrollGate(scrollGate);

  const activeSlide = slides[activeIndex];
  const prevSlide =
    count > 1 ? slides[(activeIndex - 1 + count) % count] : null;
  const nextSlide = count > 1 ? slides[(activeIndex + 1) % count] : null;
  const slideWidth = activeSlide?.designWidth ?? 654;

  return (
    <div
      className={styles.root}
      style={
        {
          "--carousel-viewport-height-progress": String(
            viewportHeight / BEALLS_V2_ARTBOARD.height,
          ),
          "--carousel-slide-width": String(slideWidth),
          "--carousel-slide-aspect": `${slideWidth} / ${viewportHeight}`,
        } as CSSProperties
      }
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      aria-live="polite"
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
      }}
    >
      <div className={styles.stageWrap}>
        {prevSlide ? (
          <button
            type="button"
            className={`${styles.stage} ${styles.peek} ${styles.peekPrev}`}
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous slide"
          >
            <Image
              className={styles.image}
              src={prevSlide.src}
              alt=""
              width={prevSlide.width}
              height={prevSlide.height}
              sizes="(min-width: 1025px) 50vw, 90vw"
              draggable={false}
            />
          </button>
        ) : null}

        <div className={styles.stage}>
          {slides.map((slide, slideIndex) => (
            <div
              className={`${styles.frame}${slideIndex === activeIndex ? ` ${styles.frameActive}` : ""}`}
              key={slide.src}
              aria-hidden={slideIndex !== activeIndex}
            >
              <Image
                className={styles.image}
                src={slide.src}
                alt={slideIndex === activeIndex ? alt : ""}
                width={slide.width}
                height={slide.height}
                sizes="(min-width: 1025px) 50vw, 90vw"
                draggable={false}
                priority={slideIndex === INITIAL_SLIDE_INDEX}
              />
            </div>
          ))}
        </div>

        {nextSlide ? (
          <button
            type="button"
            className={`${styles.stage} ${styles.peek} ${styles.peekNext}`}
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next slide"
          >
            <Image
              className={styles.image}
              src={nextSlide.src}
              alt=""
              width={nextSlide.width}
              height={nextSlide.height}
              sizes="(min-width: 1025px) 50vw, 90vw"
              draggable={false}
            />
          </button>
        ) : null}
      </div>
    </div>
  );
}
