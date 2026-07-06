import { ShowcaseVideo } from "@/components/case-study/ShowcaseVideo";
import { FLORIDA_EMAIL_PANEL } from "@/lib/bealls/florida/emailPanel";

/** Bealls Florida email mockups (154:13053). */
export function BeallsFloridaEmailPanel() {
  return (
    <ShowcaseVideo
      src={FLORIDA_EMAIL_PANEL.video}
      poster={FLORIDA_EMAIL_PANEL.poster}
      alt="Bealls Florida email designs"
      width={FLORIDA_EMAIL_PANEL.posterWidth}
      height={FLORIDA_EMAIL_PANEL.posterHeight}
    />
  );
}
