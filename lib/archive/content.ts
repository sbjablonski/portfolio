/** Archive grid — Figma Desktop - Archive (697:52871). */

export type ArchiveMotion = "divvy" | "kings-road";

/** Hover-to-play panel art shared with the v2 expand grid. */
export type ArchiveArt = "brightspeed" | "said-differently" | "bealls";

/** Case-study motion panel rendered live in a story frame (see `ArchiveLiveFrame`). */
export type ArchiveLiveKind =
  | "bealls-kop"
  | "bealls-social"
  | "bealls-posters"
  | "bealls-email"
  | "florida-kop"
  | "florida-social"
  | "florida-posters"
  | "florida-email"
  | "hc-kop"
  | "hc-social"
  | "hc-email";

export type ArchiveStoryFrame = {
  /** Still frame; also the peek thumbnail when `live` is set. */
  src: string;
  /** Replaces the still with the animated case-study panel while active. */
  live?: ArchiveLiveKind;
  /**
   * `kop` places the grid in the Figma slide's grid box instead of stretching
   * it to the carousel frame. Brightspeed: 1282:31343. Said Differently: 1282:23563.
   */
  fit?: "kop";
  /**
   * Plate behind a `kop` grid — CSS color (`#ffc800`) or absolute image path
   * (`/archive/…/kop-plate.jpg`). Defaults to Brightspeed yellow.
   */
  plate?: string;
  /** Percent inset for `fit: "kop"`. Defaults match Brightspeed 1282:31343. */
  kopBox?: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  width: number;
  height: number;
  description: string;
};

export type ArchiveStoryMeta = {
  client: string;
  agency: string;
  date: string;
  role: string;
};

export type ArchiveTile = {
  id: string;
  label: string;
  image: string;
  /** Client brand fill behind marquee tiles — not a site token. */
  background?: string;
  motion?: ArchiveMotion;
  marqueeSrc?: string;
  /** Hover-to-play WebM; `image` is the poster and reduced-motion frame. */
  video?: string;
  /** Live panel art (`image` is only a static stand-in). */
  art?: ArchiveArt;
  /** Fade-on-scroll overlay (Corona, Pizza Hut, Divvy, Kings Road, …). */
  story?: readonly ArchiveStoryFrame[];
  storyMeta?: ArchiveStoryMeta;
};

export function archiveTileHasOverlay(tile: ArchiveTile) {
  return Boolean(tile.story?.length);
}

/** "Client · Agency · Year · Role" line for a tile with story metadata. */
export function archiveStoryByline(meta: ArchiveStoryMeta) {
  return [meta.client, meta.agency, meta.date, meta.role]
    .filter(Boolean)
    .join(" · ");
}

/** Alt text for a tile image: the piece name plus agency and year when known. */
export function archiveTileAlt(tile: ArchiveTile) {
  const meta = tile.storyMeta;
  return meta ? `${tile.label}, ${meta.agency}, ${meta.date}` : tile.label;
}

export type ArchiveRow = {
  id: string;
  variant: "full" | "half" | "third" | "quarter";
  tiles: readonly ArchiveTile[];
};

const coronaPlaceholder =
  "Bealls' identity is built on eclecticism—two palettes, two typefaces, textiles, and holding shapes that flex from brand message to promotional shout without losing the thread.";

/** Shared with landing expand carousel (Corona pilot). */
export const coronaStory = [
  {
    src: "/archive/slides/corona/01.png",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/corona/02.png",
    width: 1920,
    height: 1080,
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/corona/03.png",
    width: 1920,
    height: 1080,
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/corona/04.png",
    width: 1914,
    height: 1074,
    description:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/corona/05.png",
    width: 1920,
    height: 1080,
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
] as const;

/** Shared with landing expand carousel (Pizza Hut). */
export const pizzaHutStory = [
  {
    src: "/archive/slides/pizza-hut/01.png",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/pizza-hut/02.png",
    width: 1920,
    height: 1080,
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/pizza-hut/03.png",
    width: 1920,
    height: 1080,
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/pizza-hut/04.png",
    width: 1920,
    height: 1080,
    description:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/pizza-hut/05.png",
    width: 1920,
    height: 1080,
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
] as const;

/** Shared with landing expand carousel (Divvy). */
export const divvyStory = [
  {
    src: "/archive/slides/divvy/01.png",
    width: 624,
    height: 388,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/divvy/02.png",
    width: 152,
    height: 254,
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
] as const;

/** Kings Road Coffee frames (two images from the former slide carousel). Captions are placeholders. */
export const kingsRoadStory = [
  {
    src: "/archive/slides/kings-road/01.png",
    width: 410,
    height: 254,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/kings-road/02.png",
    width: 408,
    height: 408,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
] as const;

/** Said Differently frames (Figma "Said Differently 1–7", 960 × 540). Captions are placeholders. */
export const saidDifferentlyStory = [
  {
    src: "/archive/slides/said-differently/kop-grid.jpg",
    fit: "kop",
    plate: "/archive/slides/said-differently/kop-plate.jpg",
    // Figma Grid Gallery 1282:23563 on Said Differently 1 (960×540)
    kopBox: {
      left: "12.5%",
      top: "13.799%",
      width: "75%",
      height: "72.402%",
    },
    width: 1440,
    height: 782,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/said-differently/02.png",
    width: 960,
    height: 540,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/said-differently/03.png",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/said-differently/04.png",
    width: 960,
    height: 540,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/said-differently/05.png",
    width: 960,
    height: 540,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
  {
    src: "/archive/slides/said-differently/06.svg",
    width: 960,
    height: 540,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/said-differently/07.png",
    width: 960,
    height: 540,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
] as const;

/** Brightspeed case study art frames (Figma slides 1–10, 1920 × 1080). Captions are placeholders. */
export const brightspeedStory = [
  {
    src: "/archive/slides/brightspeed/01.jpg",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/brightspeed/kop.jpg",
    fit: "kop",
    width: 1438,
    height: 766,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/brightspeed/03.jpg",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/brightspeed/04.jpg",
    width: 1920,
    height: 1080,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/brightspeed/05.jpg",
    width: 1920,
    height: 1080,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
  {
    src: "/archive/slides/brightspeed/06.jpg",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/brightspeed/07.jpg",
    width: 1920,
    height: 1080,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/brightspeed/08.jpg",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/brightspeed/09.jpg",
    width: 1920,
    height: 1080,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/brightspeed/10.jpg",
    width: 1920,
    height: 1080,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
] as const;

/** Bealls case study art frames (Bealls, Florida, Home Centric). Captions are placeholders. */
export const beallsStory = [
  {
    src: "/archive/slides/bealls/01.jpg",
    live: "bealls-kop",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/bealls/02.jpg",
    live: "bealls-social",
    width: 1920,
    height: 1080,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/bealls/03.jpg",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/bealls/04.jpg",
    live: "bealls-posters",
    width: 1920,
    height: 1080,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/bealls/05.jpg",
    width: 1920,
    height: 1080,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
  {
    src: "/archive/slides/bealls/06.jpg",
    live: "bealls-email",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/bealls/07.jpg",
    live: "florida-kop",
    width: 1920,
    height: 1080,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/bealls/08.jpg",
    live: "florida-posters",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/bealls/09.jpg",
    width: 1920,
    height: 1080,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/bealls/10.jpg",
    live: "florida-social",
    width: 1920,
    height: 1080,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
  {
    src: "/archive/slides/bealls/11.jpg",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/bealls/12.jpg",
    live: "florida-email",
    width: 1920,
    height: 1080,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
  {
    src: "/archive/slides/bealls/13.jpg",
    live: "hc-kop",
    width: 1920,
    height: 1080,
    description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    src: "/archive/slides/bealls/14.jpg",
    live: "hc-social",
    width: 1920,
    height: 1080,
    description: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam.",
  },
  {
    src: "/archive/slides/bealls/15.jpg",
    width: 1920,
    height: 1080,
    description: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea.",
  },
  {
    src: "/archive/slides/bealls/16.jpg",
    width: 1920,
    height: 1080,
    description: coronaPlaceholder,
  },
  {
    src: "/archive/slides/bealls/17.jpg",
    live: "hc-email",
    width: 1920,
    height: 1080,
    description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
  },
] as const;

/** Feature panels above the bio — same `full` tile as Corona. */
export const archiveFeatureRows: readonly ArchiveRow[] = [
  {
    id: "row-brightspeed",
    variant: "full",
    tiles: [
      {
        id: "brightspeed",
        label: "Brightspeed",
        image: "/home/landing-alt/brightspeed.png",
        art: "brightspeed",
        story: brightspeedStory,
        storyMeta: {
          client: "Brightspeed",
          agency: "Said Differently",
          date: "2026",
          role: "Design Director",
        },
      },
    ],
  },
  {
    id: "row-said-differently",
    variant: "full",
    tiles: [
      {
        id: "said-differently",
        label: "Said Differently",
        image: "/home/landing-alt/said-differently.png",
        art: "said-differently",
        story: saidDifferentlyStory,
        storyMeta: {
          client: "Said Differently",
          agency: "Said Differently",
          date: "2026",
          role: "Design Director",
        },
      },
    ],
  },
  {
    id: "row-bealls",
    variant: "full",
    tiles: [
      {
        id: "bealls",
        label: "Bealls Inc.",
        image: "/home/landing-alt/bealls.png",
        art: "bealls",
        story: beallsStory,
        storyMeta: {
          client: "Bealls Inc.",
          agency: "Said Differently",
          date: "2025",
          role: "Design Director",
        },
      },
    ],
  },
];

export const archiveRows: readonly ArchiveRow[] = [
  {
    id: "row-corona-pizza-hut",
    variant: "half",
    tiles: [
      {
        id: "corona",
        label: "Corona La Playa Vibes",
        image: "/archive/tiles/corona.png",
        story: coronaStory,
        storyMeta: {
          client: "Constellation Brands",
          agency: "GSD&M",
          date: "2025",
          role: "Assoc. Design Director",
        },
      },
      {
        id: "pizza-hut",
        label: "Pizza Hut",
        image: "/archive/tiles/pizza-hut.png",
        story: pizzaHutStory,
        storyMeta: {
          client: "Pizza Hut",
          agency: "GSD&M",
          date: "2025",
          role: "Assoc. Design Director",
        },
      },
    ],
  },
  {
    id: "row-dobel-philadelphia",
    variant: "half",
    tiles: [
      {
        id: "dobel",
        label: "Maestro Dobel Tequila",
        image: "/home/landing-alt/dobel.png",
        video: "/home/landing-alt/dobel-logo.webm",
      },
      {
        id: "philadelphia",
        label: "Philadelphia",
        image: "/archive/tiles/philadelphia.png",
      },
    ],
  },
  {
    id: "row-divvy-jcae",
    variant: "half",
    tiles: [
      {
        id: "divvy",
        label: "Divvy",
        image: "/archive/tiles/divvy.png",
        background: "#d0f85c",
        motion: "divvy",
        marqueeSrc: "/archive/marquees/divvy-box.png",
        story: divvyStory,
      },
      {
        id: "jcae",
        label: "Just Crack an Egg",
        image: "/archive/tiles/jcae.png",
      },
    ],
  },
  {
    id: "row-marshman-backmarket-krc",
    variant: "third",
    tiles: [
      {
        id: "marshman",
        label: "Marshman Moonshine",
        image: "/archive/tiles/marshman.png",
      },
      {
        id: "backmarket",
        label: "Back Market",
        image: "/archive/tiles/backmarket.png",
      },
      {
        id: "kings-road",
        label: "Kings Road Coffee",
        image: "/archive/tiles/kings-road.png",
        background: "#d7bdab",
        motion: "kings-road",
        marqueeSrc: "/archive/marquees/kings-road-bags.png",
        story: kingsRoadStory,
      },
    ],
  },
  {
    id: "row-marks",
    variant: "quarter",
    tiles: [
      {
        id: "marshman-mark",
        label: "Marshman mark",
        image: "/archive/tiles/marshman-mark.png",
      },
      {
        id: "backmarket-crest",
        label: "Back Market crest",
        image: "/archive/tiles/backmarket-crest.png",
      },
      {
        id: "kings-road-mark",
        label: "Kings Road Coffee mark",
        image: "/archive/tiles/kings-road-mark.png",
      },
      {
        id: "marshman-pattern",
        label: "Marshman pattern",
        image: "/archive/tiles/marshman-pattern.png",
      },
    ],
  },
];

export const archiveTilesById: Record<string, ArchiveTile> = Object.fromEntries(
  [...archiveFeatureRows, ...archiveRows].flatMap((row) =>
    row.tiles.map((tile) => [tile.id, tile]),
  ),
);

export const ARCHIVE_PROJECT_PARAM = "project";

export function archiveProjectHref(id: string) {
  return `/?${ARCHIVE_PROJECT_PARAM}=${encodeURIComponent(id)}`;
}

export function resolveArchiveProject(
  value: string | string[] | undefined,
) {
  const id = Array.isArray(value) ? value[0] : value;
  if (!id) return undefined;
  const tile = archiveTilesById[id];
  return tile && archiveTileHasOverlay(tile) ? id : undefined;
}
