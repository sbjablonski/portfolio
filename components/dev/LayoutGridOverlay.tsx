"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { breakpoints } from "@/lib/breakpoints";
import {
  FIGMA_GUIDES,
  LAYOUT_GRID_STORAGE_KEY,
} from "@/lib/layout/figmaGuides";
import styles from "./LayoutGridOverlay.module.css";

/** Desktop 12 / tablet portrait 8 / mobile 4. */
function columnCountForWidth(width: number) {
  if (width < breakpoints.md) return FIGMA_GUIDES.columnsMobile;
  if (width < breakpoints.xl) return FIGMA_GUIDES.columnsTablet;
  return FIGMA_GUIDES.columnsDesktop;
}

function useOverlayColumnCount() {
  const [columns, setColumns] = useState<
    | typeof FIGMA_GUIDES.columnsDesktop
    | typeof FIGMA_GUIDES.columnsTablet
    | typeof FIGMA_GUIDES.columnsMobile
  >(FIGMA_GUIDES.columnsDesktop);

  useEffect(() => {
    const update = () => setColumns(columnCountForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return columns;
}

function readStoredEnabled() {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(LAYOUT_GRID_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { enabled?: boolean };
    return Boolean(parsed.enabled);
  } catch {
    return false;
  }
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

/** Dev-only column grid — toggle with Shift+G. */
export function LayoutGridOverlay() {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const overlayColumns = useOverlayColumnCount();

  useEffect(() => {
    setEnabled(readStoredEnabled());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    window.localStorage.setItem(
      LAYOUT_GRID_STORAGE_KEY,
      JSON.stringify({ enabled }),
    );
    document.documentElement.toggleAttribute("data-layout-grid", enabled);
    return () => {
      document.documentElement.removeAttribute("data-layout-grid");
    };
  }, [enabled, mounted]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "g" && event.key !== "G") return;
      if (!event.shiftKey || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isTypingTarget(event.target)) return;

      event.preventDefault();
      setEnabled((prev) => !prev);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (process.env.NODE_ENV !== "development" || !mounted || !enabled) {
    return null;
  }

  return (
    <div className={styles.overlay} aria-hidden data-layout-grid-overlay="">
      <div
        className={styles.columnGrid}
        style={
          {
            "--overlay-grid-columns": overlayColumns,
          } as CSSProperties
        }
      >
        {Array.from({ length: overlayColumns }, (_, index) => (
          <div key={index + 1} className={styles.column} />
        ))}
      </div>
    </div>
  );
}
