"use client";

import { SplitMotionPanel } from "@/components/motion/SplitMotionPanel";
import { BRAND_GRID_MANIFEST } from "@/lib/motion/split/brand-grid.manifest";
import { BRAND_GRID_VECTOR } from "@/lib/motion/split/brand-grid.vector";

/**
 * Bealls brand grid — static Figma export (no CSS/SMIL animation yet).
 * Photos are split out; awaiting animated re-export for vector motion.
 */
export function BeallsBrandGrid() {
  return (
    <SplitMotionPanel
      manifest={BRAND_GRID_MANIFEST}
      vectorMarkup={BRAND_GRID_VECTOR}
      alt="Bealls brand grid"
      animateVector={false}
      requireCentered={false}
    />
  );
}
