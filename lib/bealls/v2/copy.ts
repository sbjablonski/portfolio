export type BeallsV2CopyKey =
  | "intro-lede"
  | "intro-overview"
  | "brand-architecture"
  | "bealls-carousel"
  | "bealls-applications"
  | "bealls-eclecticism"
  | "florida-carousel"
  | "florida-applications"
  | "florida-system"
  | "hc-carousel"
  | "hc-applications"
  | "hc-visual";

export const BEALLS_V2_COPY: Record<BeallsV2CopyKey, string> = {
  "intro-lede":
    "One gesture, three brands. An arch that lets a $2B retail group hold three genuinely distinct banners together in an off-price category that almost never earns the right to be distinct.",
  "intro-overview":
    "Bealls Inc. had rebranded into three retail banners—Bealls, Bealls Florida, and Home Centric—with Bealls being the strongest brand of the three. But those offerings weren\u2019t distinct and the brand architecture was unclear. The job, then, was to make the three read as different brands and make the parent that holds them finally read like a parent.",
  "brand-architecture":
    "We defined each banner by a value: family, community, home. While we were limited\u2014we couldn\u2019t touch the main brand colors or the logomarks due to existing storefront signage\u2014we pushed for a cohesive icon\u2014the bell\u2014across all brands.",
  "bealls-carousel":
    "Bealls became the guest-centric, family-focused outlet; Bealls Florida, a lifestyle clothier built for indoor and outdoor living. Same parent, two clearly different reasons to walk in.",
  "bealls-applications":
    "We showcased this kit of parts in three messaging applications\u2014organic social, in-store signage and promotional e-mails\u2014each showcasing how that adapts depending on brand and promotional messaging.",
  "bealls-eclecticism":
    "Bealls\u2019 identity is built on eclecticism\u2014two palettes, two typefaces, textiles, and holding shapes that flex from brand message to promotional shout without losing the thread.",
  "florida-carousel":
    "Bealls Florida, by contrast, needed to feel active but elevated as a focus on the Floridian community. Tying to Florida\u2019s Art Deco influences, we introduced a new display typeface built around the \u201cFlorida\u201d line of the existing wordmark.",
  "florida-applications":
    "The system leans on compositional restraint but lets color and photography carry the expression, with patterned shapes doing the work of coastal iconography.",
  "florida-system":
    "Across stores, signage, promotions, and digital, each banner runs its own register while the arch keeps the family recognizable.",
  "hc-carousel":
    "Home Centric came after the Bealls and Bealls Florida guidelines were complete. Because most Home Centric locations sit inside Bealls stores, we built it to share that visual structure\u2014borrowing the texture and typography from Bealls, but trading the palette for a tonal green with warmer accents and a calmer personality.",
  "hc-applications":
    "In application the brand reflects the Bealls layout structure, layering textures, photography, and frames, but with more restraint, more structure and less cropping or overlapping so messaging feels curated and orderly.",
  "hc-visual":
    "The visual identity brings inspiration for the home to life, featuring a photo direction that features quality home decor, housewares, and gifts arranged in the home environments.",
};

export type BeallsV2Credit = { role: string; name: string };

export const BEALLS_V2_END_CREDITS: readonly BeallsV2Credit[] = [
  { role: "Chief Creative Officer", name: "Josh Combs" },
  { role: "Principal", name: "Dave Foster" },
  { role: "Strategy", name: "Devin Gallaher" },
  { role: "Writer", name: "David Svedenstr\u00f6m" },
  { role: "Design Director", name: "Stephen Jablonski" },
] as const;
