"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BeallsV2BrandGrid } from "@/components/case-study/BeallsV2BrandGrid";
import { BeallsV2EmailPanel } from "@/components/case-study/BeallsV2EmailPanel";
import { BeallsV2FloridaBrandGrid } from "@/components/case-study/BeallsV2FloridaBrandGrid";
import { BeallsV2FloridaEmailPanel } from "@/components/case-study/BeallsV2FloridaEmailPanel";
import { BeallsV2FloridaPosterGrid } from "@/components/case-study/BeallsV2FloridaPosterGrid";
import { BeallsV2FloridaSocialPanel } from "@/components/case-study/BeallsV2FloridaSocialPanel";
import { BeallsV2HomeCentricBrandGrid } from "@/components/case-study/BeallsV2HomeCentricBrandGrid";
import { BeallsV2HomeCentricEmailPanel } from "@/components/case-study/BeallsV2HomeCentricEmailPanel";
import { BeallsV2HomeCentricSocialPanel } from "@/components/case-study/BeallsV2HomeCentricSocialPanel";
import { BeallsV2PosterGrid } from "@/components/case-study/BeallsV2PosterGrid";
import { BeallsV2SocialPanel } from "@/components/case-study/BeallsV2SocialPanel";
import { panelSvgsForFrame } from "@/lib/bealls/v2/framePanelSvgs";
import { beallsV2FrameShellVars } from "@/lib/bealls/v2/layout";
import { PanelRestContext } from "@/lib/motion/panelRest";
import type { ArchiveLiveKind } from "@/lib/archive/content";
import styles from "./ArchiveLiveFrame.module.css";

/** Keep a frame mounted this long after it leaves the neighbours so its slide-out has art. */
const UNMOUNT_DELAY_MS = 700;

const LIVE_PANEL_LOOKUP: Record<ArchiveLiveKind, Parameters<typeof panelSvgsForFrame>[0]> = {
  "bealls-kop": { layout: "kop", kopKey: "bealls" },
  "bealls-social": { layout: "social", socialKey: "bealls" },
  "bealls-posters": { layout: "posters", posterKey: "bealls" },
  "bealls-email": { layout: "email", emailKey: "bealls" },
  "florida-kop": { layout: "kop", kopKey: "florida" },
  "florida-social": { layout: "social", socialKey: "florida" },
  "florida-posters": { layout: "posters", posterKey: "florida" },
  "florida-email": { layout: "email", emailKey: "florida" },
  "hc-kop": { layout: "kop", kopKey: "homeCentric" },
  "hc-social": { layout: "social", socialKey: "homeCentric" },
  "hc-email": { layout: "email", emailKey: "homeCentric" },
};

/** Motion SVGs a live frame fetches on mount — for preloading ahead of arrival. */
export function archiveLiveSvgs(kind: ArchiveLiveKind) {
  return panelSvgsForFrame(LIVE_PANEL_LOOKUP[kind]);
}

function LivePanel({ kind }: { kind: ArchiveLiveKind }) {
  switch (kind) {
    case "bealls-kop":
      return <BeallsV2BrandGrid />;
    case "bealls-social":
      return <BeallsV2SocialPanel />;
    case "bealls-posters":
      return <BeallsV2PosterGrid />;
    case "bealls-email":
      return <BeallsV2EmailPanel />;
    case "florida-kop":
      return <BeallsV2FloridaBrandGrid />;
    case "florida-social":
      return <BeallsV2FloridaSocialPanel />;
    case "florida-posters":
      return <BeallsV2FloridaPosterGrid />;
    case "florida-email":
      return <BeallsV2FloridaEmailPanel />;
    case "hc-kop":
      return <BeallsV2HomeCentricBrandGrid />;
    case "hc-social":
      return <BeallsV2HomeCentricSocialPanel />;
    case "hc-email":
      return <BeallsV2HomeCentricEmailPanel />;
  }
}

/**
 * Case-study motion panel inside an Archive story frame.
 *
 * - Active: the panel's entrance plays on arrival, then it keeps its
 *   per-element hover replays once held.
 * - Near (a neighbouring frame on the track): mounted already held at its
 *   resting state, so the side frames show the same layout the centre frame
 *   settles into. It re-mounts, and plays its entrance, when it becomes active.
 * - Otherwise: unmounted shortly after, once any slide-out has finished.
 */
export function ArchiveLiveFrame({
  kind,
  active,
  near,
}: {
  kind: ArchiveLiveKind;
  active: boolean;
  near: boolean;
}) {
  const [mounted, setMounted] = useState(active || near);
  // Bumping `id` re-mounts the panel; `rest` is read once per mount.
  const [session, setSession] = useState({ id: 0, rest: !active });
  const seenRef = useRef(false);

  useEffect(() => {
    const first = !seenRef.current;
    seenRef.current = true;

    if (active) {
      setMounted(true);
      if (!first) setSession((prev) => ({ id: prev.id + 1, rest: false }));
      return;
    }
    if (near) {
      setMounted(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setMounted(false);
      setSession((prev) => ({ id: prev.id + 1, rest: true }));
    }, UNMOUNT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, near]);

  if (!mounted) return null;

  return (
    <div
      className={styles.artboard}
      style={beallsV2FrameShellVars() as CSSProperties}
    >
      <PanelRestContext.Provider value={session.rest}>
        <LivePanel key={session.id} kind={kind} />
      </PanelRestContext.Provider>
    </div>
  );
}
