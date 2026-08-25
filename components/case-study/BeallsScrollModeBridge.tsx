"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  centeredScrollFrameId,
  consumeBeallsBridgeRestore,
  findScrollAnchor,
  scrollToBeallsAnchor,
  setBeallsBridgeFrameId,
} from "@/lib/bealls/modeBridge";

/**
 * Publishes the visible scroll beat and restores it after a desktop → tablet
 * resize (frame story → scroll case study).
 */
export function BeallsScrollModeBridge({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const suppressPublishRef = useRef(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const pending = consumeBeallsBridgeRestore();
    if (!pending) return;

    const anchor = findScrollAnchor(root, pending);
    if (!anchor) return;

    suppressPublishRef.current = true;
    scrollToBeallsAnchor(anchor, pending);

    // Re-apply after layout settles (images / fonts / copy margins).
    let tries = 0;
    let raf = 0;
    const retry = () => {
      const el = findScrollAnchor(root, pending);
      if (el) scrollToBeallsAnchor(el, pending);
      tries += 1;
      if (tries < 6) {
        raf = requestAnimationFrame(retry);
        return;
      }
      suppressPublishRef.current = false;
      const id = centeredScrollFrameId(root);
      if (id) setBeallsBridgeFrameId(id);
    };
    raf = requestAnimationFrame(retry);

    return () => {
      cancelAnimationFrame(raf);
      suppressPublishRef.current = false;
    };
  }, []);

  // Capture beat while anchors are still in the document (passive effect
  // cleanups run after unmount detach — rects would be zero).
  useLayoutEffect(() => {
    const root = rootRef.current;
    return () => {
      if (!root) return;
      const id = centeredScrollFrameId(root);
      if (id) setBeallsBridgeFrameId(id);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prevRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";

    const publish = () => {
      if (suppressPublishRef.current) return;
      const id = centeredScrollFrameId(root);
      if (id) setBeallsBridgeFrameId(id);
    };

    publish();
    window.addEventListener("scroll", publish, { passive: true });
    return () => {
      window.removeEventListener("scroll", publish);
      history.scrollRestoration = prevRestoration;
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
