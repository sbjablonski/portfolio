import {
  heroArchDotMotion,
  heroArchMotion,
  heroLetterMotion,
} from "@/lib/bealls/figmaLoop";

/** Figma Hero frame (154:14772) — 1440×700 canvas, inset % relative to hero root. */
export const BEALLS_HERO = {
  width: 1440,
  height: 700,
  background: "#aa182c",
} as const;

export const heroGlyphs = [
  {
    nodeId: "154:14777",
    src: "/work/bealls/hero/glyphs/a.svg",
    width: 237,
    height: 328,
    inset: "40.14% 53.79% 36.42% 37.97%",
    motion: heroLetterMotion.a,
  },
  {
    nodeId: "154:14778",
    src: "/work/bealls/hero/glyphs/e.svg",
    width: 222,
    height: 244,
    inset: "46.18% 45.74% 36.38% 46.55%",
    motion: heroLetterMotion.e,
  },
  {
    nodeId: "154:14779",
    src: "/work/bealls/hero/glyphs/b.svg",
    width: 208,
    height: 242,
    inset: "46.28% 38.32% 36.42% 54.46%",
    motion: heroLetterMotion.b,
  },
  {
    nodeId: "154:14780",
    src: "/work/bealls/hero/glyphs/s.svg",
    width: 53,
    height: 323,
    inset: "40.15% 35.3% 36.77% 62.87%",
    motion: heroLetterMotion.s,
  },
  {
    nodeId: "154:14781",
    src: "/work/bealls/hero/glyphs/l1.svg",
    width: 53,
    height: 323,
    inset: "40.15% 32.07% 36.77% 66.1%",
    motion: heroLetterMotion.l1,
  },
  {
    nodeId: "154:14782",
    src: "/work/bealls/hero/glyphs/l2.svg",
    width: 182,
    height: 242,
    inset: "46.25% 25.1% 36.45% 68.57%",
    motion: heroLetterMotion.l2,
  },
  {
    nodeId: "154:14784",
    src: "/work/bealls/hero/glyphs/arch-dot.svg",
    width: 70,
    height: 72,
    inset: "58.58% 69.23% 36.38% 28.37%",
    motion: heroArchDotMotion,
  },
  {
    nodeId: "154:14785",
    src: "/work/bealls/hero/glyphs/arch.svg",
    width: 322,
    height: 322,
    inset: "40.43% 64.66% 36.59% 23.74%",
    motion: heroArchMotion,
    transformOrigin: "50% 50%",
  },
] as const;
