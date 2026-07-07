/** Bealls case-study showcase assets (@2x Figma exports). */
export const beallsAssets = {
  intro: {
    brandLogos: { src: "/work/bealls/intro/brand-logos.png", width: 2536, height: 1400 },
  },
  bealls: {
    carousel: {
      viewportHeight: 428,
      slides: [
        { src: "/work/bealls/carousel/bealls-1.jpg", width: 1504, height: 856 },
        { src: "/work/bealls/carousel/bealls-2.jpg", width: 1504, height: 856 },
        { src: "/work/bealls/carousel/bealls-3.jpg", width: 1504, height: 856 },
      ],
    },
    brandGrid: { src: "/work/bealls/bealls/brand-grid.png", width: 2536, height: 1448 },
    social: { src: "/work/bealls/bealls/social.png", width: 2536, height: 1400 },
    signage: { src: "/work/bealls/bealls/signage.png", width: 2536, height: 1400 },
    posterGrid: { src: "/work/bealls/bealls/poster-grid.png", width: 2536, height: 1400 },
    store: { src: "/work/bealls/bealls/store.png", width: 2536, height: 1400 },
    email: { src: "/work/bealls/bealls/email.png", width: 2536, height: 1400 },
  },
  florida: {
    carousel: {
      viewportHeight: 423,
      slides: [
        { src: "/work/bealls/carousel/florida-1.jpg", width: 1504, height: 846 },
        { src: "/work/bealls/carousel/florida-2.jpg", width: 1504, height: 846 },
        { src: "/work/bealls/carousel/florida-3.jpg", width: 1504, height: 846 },
      ],
    },
    brandGrid: { src: "/work/bealls/florida/brand-grid.png", width: 2536, height: 1376 },
    mockup1: { src: "/work/bealls/florida/mockup-1.png", width: 2536, height: 1427 },
    store: { src: "/work/bealls/florida/store.png", width: 2536, height: 1400 },
    social: { src: "/work/bealls/florida/social.png", width: 2536, height: 1400 },
    mockup2: { src: "/work/bealls/florida/mockup-2.png", width: 2536, height: 1400 },
    email: { src: "/work/bealls/florida/email.png", width: 2536, height: 1400 },
  },
  homeCentric: {
    carousel: {
      viewportHeight: 428,
      tileGap: 24,
      slides: [
        {
          src: "/work/bealls/carousel/home-centric-2.jpg",
          width: 650,
          height: 856,
          designWidth: 753,
        },
        { src: "/work/bealls/carousel/home-centric-3.jpg", width: 1504, height: 856 },
        { src: "/work/bealls/carousel/home-centric-1.jpg", width: 639, height: 856 },
      ],
    },
    kop: { src: "/work/bealls/home-centric/kop.png", width: 2536, height: 1376 },
    social: { src: "/work/bealls/home-centric/social.png", width: 2536, height: 1400 },
    mockup1: { src: "/work/bealls/home-centric/mockup-1.png", width: 2536, height: 1400 },
    mockup2: { src: "/work/bealls/home-centric/mockup-2.png", width: 2536, height: 1400 },
    mockup3: { src: "/work/bealls/home-centric/mockup-3.png", width: 2536, height: 1400 },
    email: { src: "/work/bealls/home-centric/email.png", width: 2536, height: 1400 },
  },
} as const;

export const beallsMeta = {
  client: "Bealls Inc.",
  agency: "Said Differently",
  date: "2025",
  role: "Design Director",
} as const;
