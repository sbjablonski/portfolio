"use client";

import { useEffect, useState, type RefObject } from "react";

/** True when the element's vertical center is near the viewport center. */
export function useCenteredInView(
  ref: RefObject<HTMLElement | null>,
  centerTolerance = 0.15,
) {
  const [centered, setCentered] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const sync = () => {
      const rect = element.getBoundingClientRect();
      const viewCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      const nowCentered =
        visible &&
        Math.abs(elementCenter - viewCenter) <= window.innerHeight * centerTolerance;

      setCentered((prev) => (prev === nowCentered ? prev : nowCentered));
    };

    const observer = new IntersectionObserver(sync, {
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    observer.observe(element);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [centerTolerance]);

  return centered;
}
