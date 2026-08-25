/** Figma Case Study Hero 3 (629:1528) — 1440×600 design space. */

export const BEALLS_LANDING_HERO = {
  width: 1440,
  height: 600,
  background: "#aa182c",
  href: "/work/bealls",
} as const;

const BASE = "/home/heroes/bealls";

export type Box = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type Layer = {
  src: string;
  box: Box;
  rotate?: number;
  mask?: string;
  mask2?: string;
  maskSize?: string;
  maskPosition?: string;
  zIndex?: number;
};

/** Convert Figma `inset-[t_r_b_l]` percentages on a 1440×600 frame to px. */
function boxFromInset(inset: string, frameW = 1440, frameH = 600): Box {
  const [t, r, b, l] = inset
    .replace(/%/g, "")
    .trim()
    .split(/\s+/)
    .map(Number);
  const top = (t / 100) * frameH;
  const right = (r / 100) * frameW;
  const bottom = (b / 100) * frameH;
  const left = (l / 100) * frameW;
  return {
    left,
    top,
    width: frameW - left - right,
    height: frameH - top - bottom,
  };
}

/** Outer clip frames from Figma clip-path groups. */
export const beallsLandingClips = {
  tiger: boxFromInset("-11.5% -1.69% 30.66% 68.33%"),
  photo: boxFromInset("-11.5% -1.69% 42.9% 73.1%"),
} as const;

/** Photo strips — raster fills; masks stay SVG. */
export const beallsLandingPhotos: Layer[] = [
  {
    src: `${BASE}/photo-lh4pvw.png`,
    box: boxFromInset("-50.39% -17.78% -7.56% 51.96%"),
    rotate: 180,
    mask: `${BASE}/mask-lh4pvw.svg`,
    maskSize: "480.297px 485.015px",
    maskPosition: "235.725px 233.365px",
    zIndex: 1,
  },
  {
    src: `${BASE}/photo-rph2hs.png`,
    box: boxFromInset("-13.02% -5.27% 3.5% 61.48%"),
    mask: `${BASE}/mask-rph2hs.svg`,
    maskSize: "411.61px 411.61px",
    maskPosition: "167.36px 9.129px",
    zIndex: 2,
  },
  {
    src: `${BASE}/photo-idmvk.png`,
    box: boxFromInset("-13.4% -1.23% -1.57% 37.38%"),
    mask: `${BASE}/mask-rph2hs.svg`,
    mask2: `${BASE}/mask-idmvk.svg`,
    maskSize: "411.61px 411.61px, 749.802px 547.83px",
    maskPosition: "514.492px 11.421px, 173.808px 0px",
    zIndex: 3,
  },
];

/** Cream wordmark + arch (bottom band). */
export const beallsLandingWordmark: Layer[] = [
  { src: `${BASE}/wordmark-a.svg`, box: boxFromInset("47.73% 56.08% -0.08% 27.82%"), zIndex: 10 },
  { src: `${BASE}/wordmark-e.svg`, box: boxFromInset("61.22% 40.35% -0.17% 44.59%"), zIndex: 10 },
  { src: `${BASE}/wordmark-b.svg`, box: boxFromInset("61.44% 25.83% -0.1% 60.06%"), zIndex: 10 },
  { src: `${BASE}/wordmark-s.svg`, box: boxFromInset("47.75% 19.93% 0.69% 76.49%"), zIndex: 10 },
  { src: `${BASE}/wordmark-s.svg`, box: boxFromInset("47.75% 13.63% 0.69% 82.79%"), zIndex: 10 },
  { src: `${BASE}/wordmark-l.svg`, box: boxFromInset("61.37% 0 -0.02% 87.64%"), zIndex: 10 },
  { src: `${BASE}/arch-dot.svg`, box: boxFromInset("88.91% 86.26% -0.17% 9.05%"), zIndex: 10 },
  { src: `${BASE}/arch.svg`, box: boxFromInset("48.38% 77.32% 0.3% 0"), zIndex: 10 },
];

/** Pink outlined “NOW”. */
export const beallsLandingNow: Layer[] = [
  { src: `${BASE}/now-0.svg`, box: boxFromInset("-54.67% 92.56% 113.76% -1.46%"), zIndex: 5 },
  { src: `${BASE}/now-1.svg`, box: boxFromInset("-54.17% 81.36% 114.26% 8.92%"), zIndex: 5 },
  { src: `${BASE}/now-2.svg`, box: boxFromInset("-54.66% 68.69% 113.76% 22.49%"), zIndex: 5 },
  { src: `${BASE}/now-3.svg`, box: boxFromInset("-54.17% 58.45% 114.26% 32.03%"), zIndex: 5 },
  { src: `${BASE}/now-4.svg`, box: boxFromInset("-54.17% 50.19% 114.26% 42.59%"), zIndex: 5 },
  { src: `${BASE}/now-5.svg`, box: boxFromInset("-54.17% 41.86% 114.26% 50.95%"), zIndex: 5 },
  { src: `${BASE}/now-6.svg`, box: boxFromInset("-9.27% 91.55% 69.36% -1.28%"), zIndex: 5 },
  { src: `${BASE}/now-7.svg`, box: boxFromInset("-9.77% 81.17% 68.87% 9.93%"), zIndex: 5 },
  { src: `${BASE}/now-8.svg`, box: boxFromInset("-9.27% 64.24% 69.36% 19.8%"), zIndex: 5 },
];

/** Green splat + “FLASH EVENT”. */
export const beallsLandingFlash: Layer[] = [
  { src: `${BASE}/splat.svg`, box: boxFromInset("-24.13% 41.25% 65.19% 34.19%"), zIndex: 6 },
  { src: `${BASE}/flash-0.svg`, box: boxFromInset("-7.03% 56.74% 96.06% 41.88%"), zIndex: 7 },
  { src: `${BASE}/flash-1.svg`, box: boxFromInset("-7.03% 54.97% 96.06% 43.65%"), zIndex: 7 },
  { src: `${BASE}/flash-2.svg`, box: boxFromInset("-7.03% 52.99% 96.06% 45.21%"), zIndex: 7 },
  { src: `${BASE}/flash-3.svg`, box: boxFromInset("-7.13% 51.03% 95.96% 47.34%"), zIndex: 7 },
  { src: `${BASE}/flash-4.svg`, box: boxFromInset("-7.03% 48.94% 96.06% 49.46%"), zIndex: 7 },
  { src: `${BASE}/flash-5.svg`, box: boxFromInset("5.31% 56.75% 83.72% 41.87%"), zIndex: 7 },
  { src: `${BASE}/flash-6.svg`, box: boxFromInset("5.31% 54.68% 83.72% 43.51%"), zIndex: 7 },
  { src: `${BASE}/flash-5.svg`, box: boxFromInset("5.31% 52.88% 83.72% 45.74%"), zIndex: 7 },
  { src: `${BASE}/flash-7.svg`, box: boxFromInset("5.31% 50.63% 83.72% 47.54%"), zIndex: 7 },
  { src: `${BASE}/flash-8.svg`, box: boxFromInset("5.31% 48.67% 83.72% 49.69%"), zIndex: 7 },
];
