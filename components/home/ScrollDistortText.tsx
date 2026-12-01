"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollDistortText.module.css";

/**
 * Wrapping copy that bends in as it scrolls into view — concave, then convex,
 * then flat — while stretched and blurred lines settle sharp. Each word runs
 * its own view() timeline, so words sharing a visual line move together.
 * JS only measures each word's horizontal position (`--x`, −1…1 across the
 * paragraph) so CSS can place it on the arc; the motion itself is CSS.
 */
export function ScrollDistortText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const measure = () => {
      const halfW = root.clientWidth / 2;
      if (halfW <= 0) return;
      root.style.setProperty("--half-w", `${halfW}px`);
      for (const word of root.querySelectorAll<HTMLElement>(
        `.${styles.word}`,
      )) {
        const center = word.offsetLeft + word.offsetWidth / 2;
        word.style.setProperty("--x", ((center - halfW) / halfW).toFixed(3));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [text]);

  // Odd indices are separators; keeping U+00A0 preserves no-break joins.
  const parts = text.split(/([ \u00A0])/);

  return (
    <p
      ref={ref}
      className={[styles.root, className ?? ""].filter(Boolean).join(" ")}
    >
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          part
        ) : (
          <span key={`${i}-${part}`} className={styles.word}>
            <span className={styles.exitFade}>{part}</span>
          </span>
        ),
      )}
    </p>
  );
}
