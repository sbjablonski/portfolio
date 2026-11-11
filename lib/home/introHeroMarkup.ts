import { readFileSync } from "node:fs";
import { join } from "node:path";

function wrapRange(
  markup: string,
  startNeedle: string,
  endNeedle: string,
  groupId: string,
) {
  const start = markup.indexOf(startNeedle);
  const endStart = markup.indexOf(endNeedle);
  if (start < 0 || endStart < 0) return markup;

  const end = markup.indexOf("/>", endStart);
  if (end < 0) return markup;

  return (
    markup.slice(0, start) +
    `<g id="${groupId}" data-intro-hover="">` +
    markup.slice(start, end + 2) +
    "</g>" +
    markup.slice(end + 2)
  );
}

/** Cluster Figma layers so hover can replay each lockup as one unit. */
export function wrapIntroHeroHoverGroups(markup: string) {
  let next = markup.replace(
    'id="Group_29613314"',
    'id="DESIGN_AND_DIRECTION" data-intro-hover=""',
  );

  next = next.replace(
    '<g id="CLEAR_AND_CONSISTENT"',
    '<g id="CLEAR_AND_CONSISTENT" data-intro-hover=""',
  );

  next = next.replace(
    'id="Frame_29613313"',
    'id="NAME_OVAL" data-intro-hover=""',
  );

  next = wrapRange(next, '<g id="CONCEPT"', '<path id="__4"', "CONCEPT_AND_CRAFT");
  next = wrapRange(next, '<path id="_7"', '<path id="_2_2"', "YEAR");

  return next;
}

export function loadIntroHeroMarkup() {
  // Read on each call so dev picks up SVG transform edits without a full restart.
  return wrapIntroHeroHoverGroups(
    readFileSync(join(process.cwd(), "assets/IntroHero.svg"), "utf8")
      .replace(/\binfinite\b/g, "1")
      // Ink matches site charcoal; horse fill stays rose (#9A4848) per Figma.
      .replace(/#1[Ff]1[Ff]1[Ff]/g, "var(--color-background)"),
  );
}
