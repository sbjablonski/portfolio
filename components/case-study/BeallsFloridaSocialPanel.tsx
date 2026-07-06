import { ShowcaseVideo } from "@/components/case-study/ShowcaseVideo";
import { FLORIDA_SOCIAL_PANEL } from "@/lib/bealls/florida/socialPanel";

/** Bealls Florida organic social grid (210:10480). */
export function BeallsFloridaSocialPanel() {
  return (
    <ShowcaseVideo
      src={FLORIDA_SOCIAL_PANEL.video}
      poster={FLORIDA_SOCIAL_PANEL.poster}
      alt="Bealls Florida social posts"
      width={FLORIDA_SOCIAL_PANEL.posterWidth}
      height={FLORIDA_SOCIAL_PANEL.posterHeight}
    />
  );
}
