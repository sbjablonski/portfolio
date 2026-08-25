"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BeallsV2FrameContent } from "@/components/case-study/BeallsV2FrameContent";
import {
  CaseStudyFrameStory,
  type CaseStudyFrameStoryHandle,
} from "@/components/case-study/CaseStudyFrameStory";
import { CaseStudySideRail } from "@/components/case-study/CaseStudySideRail";
import {
  peekBeallsBridgeFrameId,
  setBeallsBridgeFrameId,
  shippedIndexForBridgeFrameId,
} from "@/lib/bealls/modeBridge";
import {
  BEALLS_V2_SHIPPED_FRAMES,
  type BeallsV2Frame,
} from "@/lib/bealls/v2/frames";
import type { BeallsV2Section } from "@/lib/bealls/v2/sections";
import { beallsV2RailOverlayVars } from "@/lib/bealls/v2/layout";
import styles from "./BeallsCaseStudyV2.module.css";

/** Bealls v2 — hero through Bealls E-mail (782:42926). */
export function BeallsCaseStudyV2() {
  const [activeIndex, setActiveIndex] = useState(() =>
    shippedIndexForBridgeFrameId(peekBeallsBridgeFrameId()),
  );
  const [activeSection, setActiveSection] = useState<BeallsV2Section>(() => {
    const frame =
      BEALLS_V2_SHIPPED_FRAMES[
        shippedIndexForBridgeFrameId(peekBeallsBridgeFrameId())
      ];
    return frame?.section ?? "introduction";
  });
  const [underlayId, setUnderlayId] = useState<string | null>(null);
  const storyRef = useRef<CaseStudyFrameStoryHandle>(null);
  const activeFrame = BEALLS_V2_SHIPPED_FRAMES[activeIndex];
  const railVisible = activeFrame?.rail === "side";
  const railScrim =
    activeFrame?.layout === "carousel" || activeFrame?.mockupBleed === true;
  const navOverlay = activeFrame?.navOverlay;
  const heroChrome =
    (activeIndex === 0 || underlayId === "hero") &&
    activeFrame?.layout !== "intro";
  const surface =
    activeFrame?.layout === "brand-arch"
      ? "brand-arch"
      : activeFrame?.layout === "social"
        ? activeFrame.socialKey === "florida"
          ? "florida-social"
          : activeFrame.socialKey === "homeCentric"
            ? "hc-social"
            : "social"
        : activeFrame?.layout === "digital"
          ? "hc-digital"
          : activeFrame?.layout === "posters"
            ? activeFrame.posterKey === "florida"
              ? "florida-posters"
              : "posters"
          : activeFrame?.layout === "email"
            ? activeFrame.emailKey === "florida"
              ? "florida-email"
              : activeFrame.emailKey === "homeCentric"
                ? "hc-email"
                : "email"
            : undefined;
  const railTone =
    surface === "brand-arch" ||
    surface === "social" ||
    surface === "florida-social" ||
    surface === "hc-social" ||
    surface === "posters" ||
    surface === "email" ||
    surface === "florida-email"
      ? "onLight"
      : "default";

  useEffect(() => {
    if (!navOverlay) {
      delete document.documentElement.dataset.navOverlay;
      return;
    }
    document.documentElement.dataset.navOverlay =
      navOverlay === "light" ? "light" : "";
    return () => {
      delete document.documentElement.dataset.navOverlay;
    };
  }, [navOverlay]);

  const onIndexChange = useCallback((index: number) => {
    setActiveIndex(index);
    const frame = BEALLS_V2_SHIPPED_FRAMES[index];
    if (frame) {
      setActiveSection(frame.section);
      setBeallsBridgeFrameId(frame.id);
    }
  }, []);

  useEffect(() => {
    const frame = BEALLS_V2_SHIPPED_FRAMES[activeIndex];
    if (frame) setBeallsBridgeFrameId(frame.id);
  }, [activeIndex]);

  const onJump = useCallback((shippedIndex: number) => {
    if (shippedIndex < 0 || shippedIndex >= BEALLS_V2_SHIPPED_FRAMES.length) {
      return;
    }
    storyRef.current?.goTo(shippedIndex);
  }, []);

  const renderFrame = useCallback(
    (frame: BeallsV2Frame, active: boolean) =>
      active ? <BeallsV2FrameContent frame={frame} /> : null,
    [],
  );

  return (
    <article
      className={styles.page}
      data-case-study="bealls-v2"
      data-bealls-active-frame={activeFrame?.id}
      data-hero-active={heroChrome ? "" : undefined}
      data-surface={surface}
      data-nav-overlay={
        navOverlay === "light" ? "light" : navOverlay ? "" : undefined
      }
    >
      <div className={styles.artboard}>
        <CaseStudySideRail
          fixed
          visible={railVisible}
          tone={railTone}
          scrim={railScrim}
          activeSection={activeSection}
          activeFrameId={activeFrame?.id}
          onJump={onJump}
          style={beallsV2RailOverlayVars()}
        />
        <div className={styles.contentStage}>
          <CaseStudyFrameStory
            ref={storyRef}
            label="Bealls case study"
            frames={BEALLS_V2_SHIPPED_FRAMES}
            initialIndex={activeIndex}
            renderFrame={renderFrame}
            onIndexChange={onIndexChange}
            onUnderlayChange={setUnderlayId}
          />
        </div>
      </div>
    </article>
  );
}
