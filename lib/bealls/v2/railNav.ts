import type { BeallsV2Section } from "@/lib/bealls/v2/sections";
import { BEALLS_V2_SHIPPED_FRAMES } from "@/lib/bealls/v2/frames";

export type BeallsV2RailNavLeaf = {
  kind: "leaf";
  id: string;
  label: string;
  frameId: string;
};

export type BeallsV2RailNavGroup = {
  kind: "group";
  id: string;
  label: string;
  frameId: string;
  children: readonly BeallsV2RailNavLeaf[];
};

export type BeallsV2RailNavItem = BeallsV2RailNavLeaf | BeallsV2RailNavGroup;

export type BeallsV2RailNavSection = {
  id: Exclude<BeallsV2Section, "introduction" | "end">;
  label: string;
  /** First beat — parent row click target. */
  frameId: string;
  items: readonly BeallsV2RailNavItem[];
};

const leaf = (id: string, label: string, frameId: string): BeallsV2RailNavLeaf => ({
  kind: "leaf",
  id,
  label,
  frameId,
});

const group = (
  id: string,
  label: string,
  frameId: string,
  children: readonly BeallsV2RailNavLeaf[],
): BeallsV2RailNavGroup => ({
  kind: "group",
  id,
  label,
  frameId,
  children,
});

/** Nested beats per brand — Figma 777:18972. */
export const BEALLS_V2_RAIL_NAV_SECTIONS: readonly BeallsV2RailNavSection[] = [
  {
    id: "bealls",
    label: "Bealls",
    frameId: "bealls-carousel",
    items: [
      leaf("bealls-strategy", "Strategy", "bealls-carousel"),
      leaf("bealls-kop", "Kit of Parts", "bealls-kop"),
      group("bealls-applications", "Applications", "bealls-applications", [
        leaf("bealls-social", "Social", "bealls-social"),
        leaf("bealls-ooh", "Out of Home", "bealls-ooh"),
        leaf("bealls-posters", "In-Store Posters", "bealls-posters"),
        leaf("bealls-bus-stop", "Bus Stop Ad", "bealls-bus-stop"),
        leaf("bealls-email", "E-mail", "bealls-email"),
      ]),
    ],
  },
  {
    id: "florida",
    label: "Bealls Florida",
    frameId: "florida-intro",
    items: [
      leaf("florida-strategy", "Strategy", "florida-intro"),
      leaf("florida-kop", "Kit of Parts", "florida-kop"),
      group("florida-applications", "Applications", "florida-applications-intro", [
        leaf("florida-posters", "In-Store Posters", "florida-posters"),
        leaf("florida-ooh", "Out of Home", "florida-ooh"),
        leaf("florida-social", "Social", "florida-social"),
        leaf("florida-poster", "Poster Ad", "florida-poster"),
        leaf("florida-email", "E-mail", "florida-email"),
      ]),
    ],
  },
  {
    id: "home-centric",
    label: "Home Centric",
    frameId: "hc-intro",
    items: [
      leaf("hc-strategy", "Strategy", "hc-intro"),
      leaf("hc-kop", "Kit of Parts", "hc-kop"),
      group("hc-applications", "Applications", "hc-applications-intro", [
        leaf("hc-social", "Social", "hc-social"),
        leaf("hc-ooh", "Out of Home", "hc-ooh"),
        leaf("hc-digital", "Display Ad", "hc-digital"),
        leaf("hc-poster", "Poster Ad", "hc-poster"),
        leaf("hc-email", "E-mail", "hc-email"),
      ]),
    ],
  },
] as const;

export function shippedIndexForFrameId(frameId: string): number {
  return BEALLS_V2_SHIPPED_FRAMES.findIndex((frame) => frame.id === frameId);
}

export function frameIdForShippedIndex(index: number): string | undefined {
  return BEALLS_V2_SHIPPED_FRAMES[index]?.id;
}

function itemContainsFrame(item: BeallsV2RailNavItem, frameId: string): boolean {
  if (item.frameId === frameId) return true;
  if (item.kind === "group") {
    return item.children.some((child) => child.frameId === frameId);
  }
  return false;
}

export function railNavSectionForFrame(frameId: string | undefined) {
  if (!frameId) return undefined;
  return BEALLS_V2_RAIL_NAV_SECTIONS.find((section) =>
    section.items.some((item) => itemContainsFrame(item, frameId)),
  );
}

export function isRailNavItemActive(item: BeallsV2RailNavItem, frameId: string) {
  return itemContainsFrame(item, frameId);
}

export function isRailNavLeafActive(leafItem: BeallsV2RailNavLeaf, frameId: string) {
  return leafItem.frameId === frameId;
}
