import { ShowcaseVideo } from "@/components/case-study/ShowcaseVideo";
import { FLORIDA_BRAND_GRID_PANEL } from "@/lib/bealls/florida/brandGridPanel";

/** Bealls Florida brand tile grid (196:18458). */
export function BeallsFloridaBrandGridPanel() {
  return (
    <ShowcaseVideo
      src={FLORIDA_BRAND_GRID_PANEL.video}
      poster={FLORIDA_BRAND_GRID_PANEL.poster}
      alt="Bealls Florida brand tile grid"
      width={FLORIDA_BRAND_GRID_PANEL.posterWidth}
      height={FLORIDA_BRAND_GRID_PANEL.posterHeight}
      aspectRatio="1268 / 675"
    />
  );
}
