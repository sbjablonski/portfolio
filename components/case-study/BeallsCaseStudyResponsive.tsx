"use client";

import { useEffect, useSyncExternalStore } from "react";
import { BeallsCaseStudy } from "@/components/case-study/BeallsCaseStudy";
import { BeallsCaseStudyV2 } from "@/components/case-study/BeallsCaseStudyV2";
import {
  captureBeallsBridgeFromDom,
  clearBeallsBridge,
  markBeallsBridgeRestore,
} from "@/lib/bealls/modeBridge";
import { breakpoints } from "@/lib/breakpoints";

const FRAME_QUERY = `(min-width: ${breakpoints.xl}px)`;

function subscribeFrameMode(onStoreChange: () => void) {
  const mq = window.matchMedia(FRAME_QUERY);
  const onChange = () => {
    // Capture while the current tree is still mounted, then flag restore.
    captureBeallsBridgeFromDom();
    markBeallsBridgeRestore();
    onStoreChange();
  };
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getFrameModeSnapshot() {
  return window.matchMedia(FRAME_QUERY).matches;
}

function getFrameModeServerSnapshot() {
  return false;
}

/** Switches Bealls between frame story (desktop) and v1 scroll (mobile/tablet). */
export function BeallsCaseStudyResponsive() {
  const frameMode = useSyncExternalStore(
    subscribeFrameMode,
    getFrameModeSnapshot,
    getFrameModeServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.beallsMode = frameMode ? "frame" : "scroll";
    return () => {
      delete document.documentElement.dataset.beallsMode;
    };
  }, [frameMode]);

  useEffect(() => {
    if (!frameMode) {
      document.body.style.overflow = "";
    }
  }, [frameMode]);

  // Leave the page → next visit starts at hero (resize bridge still works).
  useEffect(() => {
    return () => {
      clearBeallsBridge();
    };
  }, []);

  return frameMode ? <BeallsCaseStudyV2 /> : <BeallsCaseStudy />;
}
