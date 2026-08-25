"use client";

import type { CSSProperties } from "react";
import {
  BEALLS_V2_META,
  type BeallsV2Section,
} from "@/lib/bealls/v2/sections";
import {
  BEALLS_V2_RAIL_NAV_SECTIONS,
  isRailNavItemActive,
  isRailNavLeafActive,
  railNavSectionForFrame,
  shippedIndexForFrameId,
  type BeallsV2RailNavItem,
  type BeallsV2RailNavLeaf,
  type BeallsV2RailNavSection,
} from "@/lib/bealls/v2/railNav";
import styles from "./CaseStudySideRail.module.css";

export function CaseStudySideRail({
  activeSection,
  activeFrameId,
  onJump,
  fixed = false,
  visible = true,
  tone = "default",
  scrim = false,
  style,
}: {
  activeSection: BeallsV2Section;
  activeFrameId?: string;
  onJump?: (shippedIndex: number) => void;
  fixed?: boolean;
  visible?: boolean;
  /** Dark text for light / brand-color backgrounds (e.g. social coral). */
  tone?: "default" | "onLight";
  /** Dark → transparent fade behind the rail (photo + carousel frames). */
  scrim?: boolean;
  style?: CSSProperties;
}) {
  const expandedSection = railNavSectionForFrame(activeFrameId);

  const jumpToFrame = (frameId: string) => {
    const index = shippedIndexForFrameId(frameId);
    if (index >= 0) onJump?.(index);
  };

  return (
    <aside
      className={[
        styles.rail,
        fixed ? styles.railFixed : "",
        visible ? styles.railVisible : "",
        tone === "onLight" ? styles.railOnLight : "",
        scrim ? styles.railScrim : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
      aria-label="Case study"
      aria-hidden={!visible}
    >
      <div className={styles.meta}>
        {(
          [
            ["Client", BEALLS_V2_META.client],
            ["Agency", BEALLS_V2_META.agency],
            ["Date", BEALLS_V2_META.date],
            ["Role", BEALLS_V2_META.role],
          ] as const
        ).map(([label, value]) => (
          <div className={styles.metaRow} key={label}>
            <span className={styles.metaLabel}>{label}</span>
            <span className={styles.metaValue}>{value}</span>
          </div>
        ))}
      </div>

      <nav className={styles.sections} aria-label="Sections">
        <button
          type="button"
          className={[
            styles.navLink,
            activeSection === "introduction" ? styles.navLinkActive : "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={() => jumpToFrame("hero")}
          tabIndex={visible ? 0 : -1}
        >
          Introduction
        </button>

        {BEALLS_V2_RAIL_NAV_SECTIONS.map((section) => (
          <BrandSection
            key={section.id}
            section={section}
            activeSection={activeSection}
            activeFrameId={activeFrameId}
            expanded={expandedSection?.id === section.id}
            onJump={jumpToFrame}
            visible={visible}
          />
        ))}
      </nav>
    </aside>
  );
}

function BrandSection({
  section,
  activeSection,
  activeFrameId,
  expanded,
  onJump,
  visible,
}: {
  section: BeallsV2RailNavSection;
  activeSection: BeallsV2Section;
  activeFrameId?: string;
  expanded: boolean;
  onJump: (frameId: string) => void;
  visible: boolean;
}) {
  const isActiveSection = activeSection === section.id;

  return (
    <div className={styles.sectionBlock}>
      <button
        type="button"
        className={[
          styles.navLink,
          isActiveSection ? styles.navLinkActive : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={() => onJump(section.frameId)}
        tabIndex={visible ? 0 : -1}
        aria-expanded={expanded}
      >
        {section.label}
      </button>

      <div
        className={[
          styles.subNavReveal,
          expanded ? styles.subNavRevealOpen : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden={!expanded}
      >
        <div className={styles.subNavInner}>
          {section.items.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              activeFrameId={activeFrameId}
              onJump={onJump}
              visible={visible && expanded}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function NavItem({
  item,
  activeFrameId,
  onJump,
  visible,
}: {
  item: BeallsV2RailNavItem;
  activeFrameId?: string;
  onJump: (frameId: string) => void;
  visible: boolean;
}) {
  const active = activeFrameId
    ? isRailNavItemActive(item, activeFrameId)
    : false;

  if (item.kind === "leaf") {
    return (
      <button
        type="button"
        className={[
          styles.navLink,
          styles.navLinkLevel1,
          active ? styles.navLinkBeatActive : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={() => onJump(item.frameId)}
        tabIndex={visible ? 0 : -1}
      >
        {item.label}
      </button>
    );
  }

  return (
    <div className={styles.groupBlock}>
      <button
        type="button"
        className={[
          styles.navLink,
          styles.navLinkLevel1,
          active ? styles.navLinkBeatActive : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={() => onJump(item.frameId)}
        tabIndex={visible ? 0 : -1}
        aria-expanded={active}
      >
        {item.label}
      </button>

      <div
        className={[
          styles.subNavReveal,
          active ? styles.subNavRevealOpen : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden={!active}
      >
        <div className={styles.subNavInner}>
          {item.children.map((child) => (
            <NavLeaf
              key={child.id}
              leaf={child}
              activeFrameId={activeFrameId}
              onJump={onJump}
              visible={visible && active}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function NavLeaf({
  leaf,
  activeFrameId,
  onJump,
  visible,
}: {
  leaf: BeallsV2RailNavLeaf;
  activeFrameId?: string;
  onJump: (frameId: string) => void;
  visible: boolean;
}) {
  const active = activeFrameId
    ? isRailNavLeafActive(leaf, activeFrameId)
    : false;

  return (
    <button
      type="button"
      className={[
        styles.navLink,
        styles.navLinkLevel2,
        active ? styles.navLinkBeatActive : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={() => onJump(leaf.frameId)}
      tabIndex={visible ? 0 : -1}
    >
      {leaf.label}
    </button>
  );
}
