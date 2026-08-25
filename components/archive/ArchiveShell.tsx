"use client";

import {
  createContext,
  useCallback,
  useContext,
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

export function ArchiveShell({
  children,
  initialProject,
}: {
  children: React.ReactNode;
  initialProject?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(initialProject ?? null);
  const [visible, setVisible] = useState(Boolean(initialProject));
  const [mounted, setMounted] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  const open = useCallback((id: string) => {
    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setOpenId(id);
    setVisible(true);
  }, []);

  const requestClose = useCallback(() => {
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
              {visible && (project?.slides || project?.story) ? (
                <ArchiveOverlay
                  key={openId}
                  label={project.label}
                  slides={project.slides}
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
