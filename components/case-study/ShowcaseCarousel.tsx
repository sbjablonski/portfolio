"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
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

/**
 * Full-bleed horizontal carousel (Figma 1440×428 viewport, 752px slides).
 * User scrolls/drags; content is tripled and scroll position wraps seamlessly.
 */
export function ShowcaseCarousel({
  slides,
  alt,
  viewportHeight = 428,
  tileGap,
}: {
  slides: readonly CarouselSlide[];
  alt: string;
  /** Viewport height in Figma px at the 1440 canvas (Florida uses 423). */
  viewportHeight?: number;
  /** Gap between slides in Figma px at the 1440 canvas (HC uses 24). */
  tileGap?: number;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);
  const isAdjustingRef = useRef(false);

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
        return;
      }

      if (scroller.scrollLeft <= 0) {
        isAdjustingRef.current = true;
        scroller.scrollLeft += setWidth;
        isAdjustingRef.current = false;
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [slides]);

  return (
    <FullBleed>
      <Reveal>
        <div
          ref={scrollerRef}
          className={styles.viewport}
          style={
            {
              "--carousel-viewport-height": `${viewportHeight}px`,
              ...(tileGap !== undefined
                ? { "--carousel-tile-gap": `${tileGap}px` }
                : {}),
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
                {slides.map((slide, slideIndex) => (
                  <div
                    className={styles.slide}
                    key={`${setIndex}-${slide.src}`}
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
                      alt={setIndex === 1 && slideIndex === 0 ? alt : ""}
                      width={slide.width}
                      height={slide.height}
                      sizes="52vw"
                      draggable={false}
                      aria-hidden={setIndex !== 1 || slideIndex !== 0}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </FullBleed>
  );
}
