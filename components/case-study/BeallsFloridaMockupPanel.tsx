import { ShowcaseVideo } from "@/components/case-study/ShowcaseVideo";
import { FLORIDA_MOCKUP_PANEL } from "@/lib/bealls/florida/mockupPanel";

/** Bealls Florida messaging tiles (196:21804). */
export function BeallsFloridaMockupPanel() {
  return (
    <ShowcaseVideo
      src={FLORIDA_MOCKUP_PANEL.video}
      poster={FLORIDA_MOCKUP_PANEL.poster}
      alt="Bealls Florida messaging tiles"
      width={FLORIDA_MOCKUP_PANEL.posterWidth}
      height={FLORIDA_MOCKUP_PANEL.posterHeight}
      background={FLORIDA_MOCKUP_PANEL.background}
      aspectRatio="1268 / 713"
    />
  );
}
