import { ShowcaseVideo } from "@/components/case-study/ShowcaseVideo";
import { BEALLS_EMAIL_PANEL } from "@/lib/bealls/emailPanel";

/** Bealls email mockups (154:12547). */
export function BeallsEmailPanel() {
  return (
    <ShowcaseVideo
      src={BEALLS_EMAIL_PANEL.video}
      poster={BEALLS_EMAIL_PANEL.poster}
      alt="Bealls email designs"
      width={BEALLS_EMAIL_PANEL.posterWidth}
      height={BEALLS_EMAIL_PANEL.posterHeight}
      background={BEALLS_EMAIL_PANEL.background}
    />
  );
}
