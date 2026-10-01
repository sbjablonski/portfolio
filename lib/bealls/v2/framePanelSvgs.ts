import { BEALLS_V2_BRAND_GRID_PANEL } from "@/lib/bealls/v2/brandGridPanel";
import { BEALLS_V2_EMAIL_PANEL } from "@/lib/bealls/v2/emailPanel";
import { BEALLS_V2_FLORIDA_BRAND_GRID_PANEL } from "@/lib/bealls/v2/floridaBrandGridPanel";
import { BEALLS_V2_FLORIDA_EMAIL_PANEL } from "@/lib/bealls/v2/floridaEmailPanel";
import { BEALLS_V2_FLORIDA_POSTER_GRID_PANEL } from "@/lib/bealls/v2/floridaPosterGridPanel";
import { BEALLS_V2_FLORIDA_SOCIAL_PANEL } from "@/lib/bealls/v2/floridaSocialPanel";
import { BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL } from "@/lib/bealls/v2/homeCentricBrandGridPanel";
import { BEALLS_V2_HOME_CENTRIC_DIGITAL_PANEL } from "@/lib/bealls/v2/homeCentricDigitalPanel";
import { BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL } from "@/lib/bealls/v2/homeCentricEmailPanel";
import { BEALLS_V2_HOME_CENTRIC_SOCIAL_PANEL } from "@/lib/bealls/v2/homeCentricSocialPanel";
import { BEALLS_V2_POSTER_GRID_PANEL } from "@/lib/bealls/v2/posterGridPanel";
import { BEALLS_V2_SOCIAL_PANEL } from "@/lib/bealls/v2/socialPanel";

type PanelSvgLookup = {
  layout: string;
  kopKey?: string;
  socialKey?: string;
  posterKey?: string;
  emailKey?: string;
};

/**
 * Inline motion panel SVG(s) a composed v2 frame will fetch on mount, so the
 * frame story can warm them (and their external rasters) ahead of time.
 */
export function panelSvgsForFrame(frame: PanelSvgLookup): readonly string[] {
  switch (frame.layout) {
    case "kop":
      return [
        frame.kopKey === "florida"
          ? BEALLS_V2_FLORIDA_BRAND_GRID_PANEL.svg
          : frame.kopKey === "homeCentric"
            ? BEALLS_V2_HOME_CENTRIC_BRAND_GRID_PANEL.svg
            : BEALLS_V2_BRAND_GRID_PANEL.svg,
      ];
    case "social":
      return [
        frame.socialKey === "florida"
          ? BEALLS_V2_FLORIDA_SOCIAL_PANEL.svg
          : frame.socialKey === "homeCentric"
            ? BEALLS_V2_HOME_CENTRIC_SOCIAL_PANEL.svg
            : BEALLS_V2_SOCIAL_PANEL.svg,
      ];
    case "digital":
      return [BEALLS_V2_HOME_CENTRIC_DIGITAL_PANEL.svg];
    case "posters":
      return [
        frame.posterKey === "florida"
          ? BEALLS_V2_FLORIDA_POSTER_GRID_PANEL.svg
          : BEALLS_V2_POSTER_GRID_PANEL.svg,
      ];
    case "email":
      return [
        frame.emailKey === "florida"
          ? BEALLS_V2_FLORIDA_EMAIL_PANEL.svg
          : frame.emailKey === "homeCentric"
            ? BEALLS_V2_HOME_CENTRIC_EMAIL_PANEL.svg
            : BEALLS_V2_EMAIL_PANEL.svg,
      ];
    default:
      return [];
  }
}
