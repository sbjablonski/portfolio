export type BeallsV2Section =
  | "introduction"
  | "bealls"
  | "florida"
  | "home-centric"
  | "end";

export type BeallsV2SectionNav = {
  id: BeallsV2Section;
  label: string;
  frameIndex: number;
};

/** Breadcrumb jumps — first frame index per section. */
export const BEALLS_V2_SECTIONS: readonly BeallsV2SectionNav[] = [
  { id: "introduction", label: "Introduction", frameIndex: 0 },
  { id: "bealls", label: "Bealls", frameIndex: 4 },
  { id: "florida", label: "Bealls Florida", frameIndex: 12 },
  { id: "home-centric", label: "Home Centric", frameIndex: 20 },
] as const;

export const BEALLS_V2_META = {
  client: "Bealls Inc.",
  agency: "Said Differently",
  date: "2025",
  role: "Design Director",
} as const;
