"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "motion/react";
import {
  ARCHIVE_PROJECT_PARAM,
  archiveTilesById,
} from "@/lib/archive/content";
import { preloadOverlayImages } from "@/lib/archive/preloadOverlayImages";
import { archiveLiveSvgs } from "./ArchiveLiveFrame";
import { ArchiveOverlay } from "./ArchiveOverlay";
import styles from "./ArchiveShell.module.css";

type ArchiveOverlayContextValue = {
  open: (id: string) => void;
};

const ArchiveOverlayContext =
  createContext<ArchiveOverlayContextValue | null>(null);

export function useArchiveOverlay() {
  const ctx = useContext(ArchiveOverlayContext);
  if (!ctx) {
    throw new Error("useArchiveOverlay must be used within ArchiveShell");
  }
  return ctx;
}

function clearArchiveProjectParam() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(ARCHIVE_PROJECT_PARAM)) return;
  url.searchParams.delete(ARCHIVE_PROJECT_PARAM);
  window.history.replaceState(
    window.history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
}

async function warmProjectOverlay(id: string) {
  const project = archiveTilesById[id];
  const story = project?.story;
  if (!story?.length) return false;
  await preloadOverlayImages(story, archiveLiveSvgs);
  return true;
}

export function ArchiveShell({
  children,
  initialProject,
}: {
  children: React.ReactNode;
  initialProject?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);
  /** Ignore stale preload results when the user opens another project quickly. */
  const openGenerationRef = useRef(0);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!initialProject) return;

    const generation = ++openGenerationRef.current;
    let cancelled = false;

    void warmProjectOverlay(initialProject).then((ok) => {
      if (cancelled || !ok || generation !== openGenerationRef.current) return;
      setOpenId(initialProject);
      setVisible(true);
    });

    return () => {
      cancelled = true;
    };
  }, [initialProject]);

  const open = useCallback((id: string) => {
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const generation = ++openGenerationRef.current;
    void warmProjectOverlay(id).then((ok) => {
      if (!ok || generation !== openGenerationRef.current) return;
      setOpenId(id);
      setVisible(true);
    });
  }, []);

  const requestClose = useCallback(() => {
    openGenerationRef.current += 1;
    setVisible(false);
    clearArchiveProjectParam();
  }, []);

  const handleExitComplete = useCallback(() => {
    setOpenId(null);
    openerRef.current?.focus();
  }, []);

  const value = useMemo(() => ({ open }), [open]);
  const project = openId ? archiveTilesById[openId] : undefined;

  return (
    <ArchiveOverlayContext.Provider value={value}>
      <div
        className={`${styles.stage}${visible ? ` ${styles.stageRecede}` : ""}`}
      >
        {children}
      </div>
      {mounted
        ? createPortal(
            <AnimatePresence onExitComplete={handleExitComplete}>
              {visible && project?.story ? (
                <ArchiveOverlay
                  key={openId}
                  label={project.label}
                  story={project.story}
                  storyMeta={project.storyMeta}
                  onClose={requestClose}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </ArchiveOverlayContext.Provider>
  );
}
