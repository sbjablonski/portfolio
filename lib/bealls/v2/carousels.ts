import type { CarouselSlide } from "@/components/case-study/ShowcaseCarousel";

export type BeallsV2CarouselKey = "bealls" | "florida" | "homeCentric";

export type BeallsV2CarouselConfig = {
  slides: readonly CarouselSlide[];
  alt: string;
  viewportHeight: number;
};

const BEALLS_V2_CAROUSEL_SLIDES = [
  {
    src: "/work/bealls/v2/carousel/01.png",
    width: 754,
    height: 800,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/02.png",
    width: 1308,
    height: 800,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/03.png",
    width: 754,
    height: 800,
    designWidth: 654,
  },
] as const satisfies readonly CarouselSlide[];

/** Figma 780:32529 — 654×400 slides; gap from --spacing-tile-gap. */
const FLORIDA_V2_CAROUSEL_SLIDES = [
  {
    src: "/work/bealls/v2/carousel/florida/01.png",
    width: 746,
    height: 800,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/florida/02.png",
    width: 1308,
    height: 800,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/florida/03.png",
    width: 746,
    height: 800,
    designWidth: 654,
  },
] as const satisfies readonly CarouselSlide[];

/** Figma 782:48247 — Home Centric intro carousel (654×400 slides). */
const HOME_CENTRIC_V2_CAROUSEL_SLIDES = [
  {
    src: "/work/bealls/v2/carousel/home-centric/01.png",
    width: 764,
    height: 820,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/home-centric/02.png",
    width: 1308,
    height: 800,
    designWidth: 654,
  },
  {
    src: "/work/bealls/v2/carousel/home-centric/03.png",
    width: 754,
    height: 800,
    designWidth: 654,
  },
] as const satisfies readonly CarouselSlide[];

export const BEALLS_V2_CAROUSELS: Record<
  BeallsV2CarouselKey,
  BeallsV2CarouselConfig
> = {
  bealls: {
    slides: BEALLS_V2_CAROUSEL_SLIDES,
    alt: "Bealls brand carousel",
    viewportHeight: 400,
  },
  florida: {
    slides: FLORIDA_V2_CAROUSEL_SLIDES,
    alt: "Bealls Florida brand carousel",
    viewportHeight: 400,
  },
  homeCentric: {
    slides: HOME_CENTRIC_V2_CAROUSEL_SLIDES,
    alt: "Home Centric brand carousel",
    viewportHeight: 400,
  },
};
