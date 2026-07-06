"use client";

import { SplitMotionPanel } from "@/components/motion/SplitMotionPanel";
import { SOCIAL_MANIFEST } from "@/lib/motion/split/social.manifest";
import { SOCIAL_VECTOR } from "@/lib/motion/split/social.vector";

/** Bealls social animation — split vector animation + external photo layers. */
export function SocialAnimation() {
  return (
    <SplitMotionPanel
      manifest={SOCIAL_MANIFEST}
      vectorMarkup={SOCIAL_VECTOR}
      alt="Bealls social campaign"
    />
  );
}
