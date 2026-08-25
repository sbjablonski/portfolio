/** Archive grid — Figma Desktop - Archive (697:52871). */

export type ArchiveMotion = "divvy" | "kings-road";

export type ArchiveSlide = {
  src: string;
  width: number;
  height: number;
};

export type ArchiveStoryFrame = {
  src: string;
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
  slides?: readonly ArchiveSlide[];
  /** Fade-on-scroll overlay (Corona, Pizza Hut); distinct from the horizontal carousel. */
  story?: readonly ArchiveStoryFrame[];
  storyMeta?: ArchiveStoryMeta;
};

export function archiveTileHasOverlay(tile: ArchiveTile) {
  return Boolean(tile.slides?.length || tile.story?.length);
}

export type ArchiveRow = {
  id: string;
  variant: "full" | "half" | "third" | "quarter";
  tiles: readonly ArchiveTile[];
};

const divvySlides = [
  { src: "/archive/slides/divvy/01.png", width: 624, height: 388 },
  { src: "/archive/slides/divvy/02.png", width: 152, height: 254 },
] as const;

const kingsRoadSlides = [
  { src: "/archive/slides/kings-road/01.png", width: 410, height: 254 },
  { src: "/archive/slides/kings-road/02.png", width: 408, height: 408 },
] as const;

const coronaPlaceholder =
  "Bealls' identity is built on eclecticism—two palettes, two typefaces, textiles, and holding shapes that flex from brand message to promotional shout without losing the thread.";

const coronaStory = [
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

const pizzaHutStory = [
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

export const archiveRows: readonly ArchiveRow[] = [
  {
    id: "row-corona",
    variant: "full",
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
    ],
  },
  {
    id: "row-pizza-hut",
    variant: "full",
    tiles: [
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
    id: "row-usaf",
    variant: "full",
    tiles: [
      {
        id: "usaf",
        label: "U.S. Air Force",
        image: "/archive/tiles/usaf.png",
      },
    ],
  },
  {
    id: "row-philadelphia-divvy",
    variant: "half",
    tiles: [
      {
        id: "philadelphia",
        label: "Philadelphia",
        image: "/archive/tiles/philadelphia.png",
      },
      {
        id: "divvy",
        label: "Divvy",
        image: "/archive/tiles/divvy.png",
        background: "#d0f85c",
        motion: "divvy",
        marqueeSrc: "/archive/marquees/divvy-box.png",
        slides: divvySlides,
      },
    ],
  },
  {
    id: "row-jcae-classico",
    variant: "half",
    tiles: [
      {
        id: "jcae",
        label: "Just Crack an Egg",
        image: "/archive/tiles/jcae.png",
      },
      {
        id: "tomato-classico",
        label: "Tomato Classico",
        image: "/archive/tiles/tomato-classico.png",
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
        slides: kingsRoadSlides,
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
  archiveRows.flatMap((row) => row.tiles.map((tile) => [tile.id, tile])),
);

export const ARCHIVE_PROJECT_PARAM = "project";

export function archiveProjectHref(id: string) {
  return `/archive?${ARCHIVE_PROJECT_PARAM}=${encodeURIComponent(id)}`;
}

export function resolveArchiveProject(
  value: string | string[] | undefined,
) {
  const id = Array.isArray(value) ? value[0] : value;
  if (!id) return undefined;
  const tile = archiveTilesById[id];
  return tile && archiveTileHasOverlay(tile) ? id : undefined;
}
