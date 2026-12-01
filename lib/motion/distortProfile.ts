/**
 * The scroll-distort keyframes (ScrollDistortText), sampled by progress `p`
 * (drop is normalized to 1 at the edge the content is leaving from):
 * 0 = at the outer edge, 1 = settled flat at the inner edge of the band.
 * Negative bend = concave, positive = convex.
 */
const PROFILE = [
  { p: 0, bend: -1, stretch: 1.45, drop: 1 },
  { p: 0.3, bend: -0.7, stretch: 1.32, drop: 0.64 },
  { p: 0.65, bend: 0.6, stretch: 1.1, drop: 0.2 },
  { p: 1, bend: 0, stretch: 1, drop: 0 },
] as const;

export function sampleDistortProfile(p: number) {
  for (let i = 1; i < PROFILE.length; i += 1) {
    const b = PROFILE[i];
    if (p <= b.p) {
      const a = PROFILE[i - 1];
      const k = (p - a.p) / (b.p - a.p);
      return {
        bend: a.bend + (b.bend - a.bend) * k,
        stretch: a.stretch + (b.stretch - a.stretch) * k,
        drop: a.drop + (b.drop - a.drop) * k,
      };
    }
  }
  return PROFILE[PROFILE.length - 1];
}
