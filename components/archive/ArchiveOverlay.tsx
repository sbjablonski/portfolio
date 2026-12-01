"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShowcaseCarousel } from "@/components/case-study/ShowcaseCarousel";
import type { ArchiveSlide, ArchiveStoryFrame, ArchiveStoryMeta } from "@/lib/archive/content";
import { ArchiveStory } from "./ArchiveStory";
import styles from "./ArchiveOverlay.module.css";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const OVERLAY_S = 0.5;
const CAROUSEL_S = 0.45;
const CAROUSEL_DELAY_S = 0.35;

export function ArchiveOverlay({
  label,
  slides,
  story,
  storyMeta,
  onClose,
}: {
  label: string;
  slides?: readonly ArchiveSlide[];
  story?: readonly ArchiveStoryFrame[];
  storyMeta?: ArchiveStoryMeta;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const fadeIn = reducedMotion
    ? { duration: 0 }
    : { delay: CAROUSEL_DELAY_S, duration: CAROUSEL_S, ease: EASE_OUT_EXPO };
  const fadeOut = reducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: EASE_OUT_EXPO };

  return (
    <motion.div
      className={styles.overlay}
      data-page-exit=""
      initial={{ opacity: reducedMotion ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0 : OVERLAY_S,
        ease: EASE_OUT_EXPO,
      }}
    >
      <div className={styles.scrim} onClick={onClose} aria-hidden />
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        {story ? null : (
          <motion.button
            type="button"
            className={`${styles.close} ${styles.closeDocked}`}
            onClick={onClose}
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1, transition: fadeIn }}
            exit={{ opacity: 0, transition: fadeOut }}
          >
            Close
          </motion.button>
        )}
        <motion.div
          className={
            story ? styles.story : styles.carousel
          }
          initial={{ opacity: reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1, transition: fadeIn }}
          exit={{ opacity: 0, transition: fadeOut }}
        >
          {story ? (
            <ArchiveStory
              label={label}
              frames={story}
              meta={storyMeta}
              close={
                <motion.button
                  type="button"
                  className={`${styles.close} ${styles.closeStory}`}
                  onClick={onClose}
                  initial={{ opacity: reducedMotion ? 1 : 0 }}
                  animate={{ opacity: 1, transition: fadeIn }}
                  exit={{ opacity: 0, transition: fadeOut }}
                >
                  Close
                </motion.button>
              }
            />
          ) : slides ? (
            <ShowcaseCarousel
              slides={slides}
              alt={label}
              framed={false}
              autoScrollOnHover
            />
          ) : null}
        </motion.div>
      </div>
    </motion.div>
  );
}
