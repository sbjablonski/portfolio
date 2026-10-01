import type { BeallsV2CopyKey } from "@/lib/bealls/v2/copy";
import type { BeallsV2CarouselKey } from "@/lib/bealls/v2/carousels";
import { panelSvgsForFrame } from "@/lib/bealls/v2/framePanelSvgs";
import type { BeallsV2Section } from "@/lib/bealls/v2/sections";

export type BeallsV2Rail = "none" | "side" | "horizontal";

export type BeallsV2KopKey = "bealls" | "florida" | "homeCentric";
export type BeallsV2PosterKey = "bealls" | "florida";
export type BeallsV2SocialKey = "bealls" | "florida" | "homeCentric";
export type BeallsV2EmailKey = "bealls" | "florida" | "homeCentric";

export type BeallsV2Layout =
  | "hero"
  | "intro"
  | "text"
  | "brand-arch"
  | "carousel"
  | "kop"
  | "social"
  | "digital"
  | "posters"
  | "email"
  | "mockup"
  | "end";

export type BeallsV2FrameKind = "composed" | "mockup";

export type BeallsV2Frame = {
  id: string;
  nodeId: string;
  name: string;
  section: BeallsV2Section;
  kind: BeallsV2FrameKind;
  layout: BeallsV2Layout;
  rail: BeallsV2Rail;
  copyKey?: BeallsV2CopyKey;
  carouselKey?: BeallsV2CarouselKey;
  kopKey?: BeallsV2KopKey;
  posterKey?: BeallsV2PosterKey;
  socialKey?: BeallsV2SocialKey;
  emailKey?: BeallsV2EmailKey;
  panelSlug?: string;
  /** Full-bleed mockup (edge-to-edge); default is the inset Brand Architecture slot. */
  mockupBleed?: boolean;
  /** Transparent nav over the frame. `true` = dark text (light surface); `"light"` = light text (dark surface). */
  navOverlay?: boolean | "light";
  display: { src: string; width: number; height: number };
  placeholder?: string;
  /** Inline motion panel SVG(s) this composed frame fetches — warmed by the frame story. */
  panelSvgs?: readonly string[];
};

const FRAME_W = 1440;
const FRAME_H = 784;

function panel(
  id: string,
  nodeId: string,
  name: string,
  section: BeallsV2Section,
  slug: string,
  height = 704,
  options: {
    bleed?: boolean;
    navOverlay?: boolean;
    ext?: "png" | "jpg";
    rail?: BeallsV2Rail;
  } = {},
): BeallsV2Frame {
  const ext = options.ext ?? "png";
  const base = `/work/bealls/v2/panels/${slug}`;
  const bleed = options.bleed === true;
  return {
    id,
    nodeId,
    name,
    section,
    kind: "mockup",
    layout: "mockup",
    rail: options.rail ?? (bleed ? "side" : "none"),
    panelSlug: slug,
    mockupBleed: bleed || undefined,
    navOverlay: options.navOverlay === true ? true : undefined,
    display: {
      src: `${base}.${ext}`,
      width: bleed ? FRAME_W : 1320,
      height: bleed ? FRAME_H : height,
    },
    placeholder: `${base}-placeholder.${ext}`,
  };
}

function composed(
  id: string,
  nodeId: string,
  name: string,
  section: BeallsV2Section,
  layout: BeallsV2Layout,
  rail: BeallsV2Rail,
  extras: Partial<
    Pick<
      BeallsV2Frame,
      | "copyKey"
      | "carouselKey"
      | "kopKey"
      | "posterKey"
      | "socialKey"
      | "emailKey"
      | "panelSlug"
      | "navOverlay"
    >
  > = {},
): BeallsV2Frame {
  const panelSvgs = panelSvgsForFrame({ layout, ...extras });
  return {
    id,
    nodeId,
    name,
    section,
    kind: "composed",
    layout,
    rail,
    display: { src: "", width: FRAME_W, height: FRAME_H },
    ...(panelSvgs.length > 0 ? { panelSvgs } : {}),
    ...extras,
  };
}

/** 29 scroll frames — composed layouts + mockup panels on shared 1440×784 grid. */
export const BEALLS_V2_FRAMES: readonly BeallsV2Frame[] = [
  composed("hero", "777:7203", "Bealls - Hero", "introduction", "hero", "side"),
  composed("intro", "777:8020", "Bealls - Intro", "introduction", "intro", "side", {
    copyKey: "bealls-eclecticism",
  }),
  composed("intro-2", "777:8313", "Bealls - Intro 2", "introduction", "intro", "side", {
    copyKey: "intro-overview",
  }),
  composed(
    "brand-architecture",
    "885:41504",
    "Bealls - Brand Architecture",
    "introduction",
    "brand-arch",
    "side",
    {
      copyKey: "brand-architecture",
      panelSlug: "04-brand-architecture",
      navOverlay: true,
    },
  ),
  composed(
    "bealls-carousel",
    "777:16805",
    "Bealls - Bealls carousel",
    "bealls",
    "carousel",
    "side",
    { copyKey: "bealls-carousel", carouselKey: "bealls" },
  ),
  composed(
    "bealls-kop",
    "777:17754",
    "Bealls - Bealls KOP",
    "bealls",
    "kop",
    "side",
    { kopKey: "bealls" },
  ),
  composed(
    "bealls-applications",
    "777:18972",
    "Bealls - Bealls Applications",
    "bealls",
    "text",
    "side",
    { copyKey: "bealls-applications" },
  ),
  composed(
    "bealls-social",
    "777:19437",
    "Bealls - Bealls Applications Social",
    "bealls",
    "social",
    "side",
    { socialKey: "bealls" },
  ),
  panel("bealls-ooh", "779:24401", "Bealls - Bealls Applications OOH", "bealls", "09-ooh", 643, {
    bleed: true,
    navOverlay: true,
  }),
  composed(
    "bealls-posters",
    "780:24984",
    "Bealls - Bealls Applications Posters",
    "bealls",
    "posters",
    "side",
    { posterKey: "bealls" },
  ),
  panel(
    "bealls-bus-stop",
    "780:27328",
    "Bealls - Bealls Applications Bus Stop",
    "bealls",
    "11-bus-stop",
    643,
    { bleed: true },
  ),
  composed(
    "bealls-email",
    "782:42926",
    "Bealls - Bealls Applications E-mail",
    "bealls",
    "email",
    "side",
    { emailKey: "bealls" },
  ),
  composed(
    "florida-intro",
    "780:29786",
    "Bealls - Bealls Florida Intro",
    "florida",
    "carousel",
    "side",
    { copyKey: "florida-carousel", carouselKey: "florida" },
  ),
  composed(
    "florida-kop",
    "780:34986",
    "Bealls - Bealls Florida KOP",
    "florida",
    "kop",
    "side",
    { kopKey: "florida" },
  ),
  composed(
    "florida-applications-intro",
    "782:40414",
    "Bealls - Bealls Florida Applications Intro",
    "florida",
    "text",
    "side",
    { copyKey: "florida-applications" },
  ),
  composed(
    "florida-posters",
    "782:40444",
    "Bealls - Bealls Florida Applications Posters",
    "florida",
    "posters",
    "side",
    { posterKey: "florida", navOverlay: "light" },
  ),
  panel(
    "florida-ooh",
    "782:40772",
    "Bealls - Bealls Florida Applications OOH",
    "florida",
    "17-florida-ooh",
    643,
    { bleed: true },
  ),
  composed(
    "florida-social",
    "782:40804",
    "Bealls - Bealls Florida Applications Social",
    "florida",
    "social",
    "side",
    { socialKey: "florida", navOverlay: true },
  ),
  panel(
    "florida-poster",
    "782:45643",
    "Bealls - Bealls Florida Applications Poster",
    "florida",
    "19-florida-poster",
    643,
    { bleed: true, ext: "jpg" },
  ),
  composed(
    "florida-email",
    "782:45675",
    "Bealls - Bealls Florida Applications E-mail",
    "florida",
    "email",
    "side",
    { emailKey: "florida" },
  ),
  composed(
    "hc-intro",
    "782:48247",
    "Bealls - Home Centric Intro",
    "home-centric",
    "carousel",
    "side",
    { copyKey: "hc-visual", carouselKey: "homeCentric" },
  ),
  composed(
    "hc-kop",
    "782:48713",
    "Bealls - Home Centric KOP",
    "home-centric",
    "kop",
    "side",
    { kopKey: "homeCentric" },
  ),
  composed(
    "hc-applications-intro",
    "782:48682",
    "Bealls - Home Centric Applications Intro",
    "home-centric",
    "text",
    "side",
    { copyKey: "hc-applications" },
  ),
  composed(
    "hc-social",
    "782:50588",
    "Bealls - Home Centric Applications Social",
    "home-centric",
    "social",
    "side",
    { socialKey: "homeCentric", navOverlay: true },
  ),
  panel(
    "hc-ooh",
    "782:53418",
    "Bealls - Home Centric Applications OOH",
    "home-centric",
    "25-hc-ooh",
    643,
    { bleed: true, navOverlay: true },
  ),
  composed(
    "hc-digital",
    "782:53854",
    "Bealls - Home Centric Applications Digital",
    "home-centric",
    "digital",
    "side",
    { navOverlay: "light" },
  ),
  panel(
    "hc-poster",
    "788:57858",
    "Bealls - Home Centric Applications Poster",
    "home-centric",
    "27-hc-poster",
    643,
    { bleed: true },
  ),
  composed(
    "hc-email",
    "782:55555",
    "Bealls - Home Centric Applications E-mail",
    "home-centric",
    "email",
    "side",
    { emailKey: "homeCentric" },
  ),
  composed("end", "789:513", "Bealls - End", "end", "end", "none"),
] as const;

/** Shipped scroll frames (skips deprecated / not-yet-built steps). */
const SHIPPED_FRAME_IDS = [
  "hero",
  "intro",
  "intro-2",
  "brand-architecture",
  "bealls-carousel",
  "bealls-kop",
  "bealls-applications",
  "bealls-social",
  "bealls-ooh",
  "bealls-posters",
  "bealls-bus-stop",
  "bealls-email",
  "florida-intro",
  "florida-kop",
  "florida-applications-intro",
  "florida-posters",
  "florida-ooh",
  "florida-social",
  "florida-poster",
  "florida-email",
  "hc-intro",
  "hc-kop",
  "hc-applications-intro",
  "hc-social",
  "hc-ooh",
  "hc-digital",
  "hc-poster",
  "hc-email",
  "end",
] as const;

export const BEALLS_V2_SHIPPED_FRAMES = BEALLS_V2_FRAMES.filter((frame) =>
  (SHIPPED_FRAME_IDS as readonly string[]).includes(frame.id),
);

/** @deprecated Use BEALLS_V2_SHIPPED_FRAMES */
export const BEALLS_V2_INTRO_FRAMES = BEALLS_V2_SHIPPED_FRAMES;

export function sectionForFrameIndex(index: number): BeallsV2Section {
  return BEALLS_V2_FRAMES[index]?.section ?? "introduction";
}

export function railForFrameIndex(index: number): BeallsV2Rail {
  return BEALLS_V2_FRAMES[index]?.rail ?? "none";
}
