/**
 * Canonical breakpoint values, documented alongside the tokens in
 * app/styles/tokens.css (media queries cannot consume CSS custom properties).
 */
export const breakpoints = {
  md: 768,
  lg: 1120,
  /** Above Figma tablet (1024) — Bealls frame story mode. */
  xl: 1025,
  /** Wide desktop — home bio narrows to page cols 5–8. */
  wide: 1700,
} as const;
