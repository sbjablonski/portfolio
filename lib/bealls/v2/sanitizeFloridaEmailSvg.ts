/** Remap BFemailMockup.svg (1268×700) onto Figma v2 Florida email (782:45675 / 1440×784). */

const SRC = { width: 1268, height: 700 } as const;
const DST = { width: 1440, height: 784 } as const;

/** Source email canvas width → Figma BF Email * width. */
const EMAIL_SCALE = 318 / 238;

type EmailPlacement = {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
};

/** SVG group ids → Figma BF Email Bottom / Middle / Top slots. */
const EMAIL_PLACEMENTS: readonly EmailPlacement[] = [
  {
    id: "BF_Email_Bottom",
    from: { x: 257, y: 52 },
    to: { x: 283, y: 83 },
  },
  {
    id: "BF_Email_Middle",
    from: { x: 515, y: -376 },
    to: { x: 617, y: -608 },
  },
  {
    id: "BF_Email_Top",
    from: { x: 773, y: -954 },
    to: { x: 951, y: -1320 },
  },
] as const;

function fmt(n: number) {
  const rounded = Math.round(n * 1000) / 1000;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function placementTransform(x: number, y: number) {
  return `translate(${fmt(x)} ${fmt(y)}) scale(${fmt(EMAIL_SCALE)})`;
}

function rewriteEntranceKeyframes(markup: string) {
  let next = markup;
  for (const email of EMAIL_PLACEMENTS) {
    const fromX = `translateX(${email.from.x}px)`;
    const fromY = `translateY(${email.from.y}px)`;
    const toXY = `translateX(${fmt(email.to.x)}px) translateY(${fmt(email.to.y)}px) scale(${fmt(EMAIL_SCALE)})`;
    next = next.split(`${fromX} ${fromY}`).join(toXY);
  }
  return next;
}

function rewriteGroupTransforms(markup: string) {
  let next = markup;
  for (const email of EMAIL_PLACEMENTS) {
    const pattern = new RegExp(
      `(<g\\b[^>]*\\bid="${email.id}"[^>]*\\btransform=")[^"]*(")`,
    );
    next = next.replace(pattern, `$1${placementTransform(email.to.x, email.to.y)}$2`);
  }
  return next;
}

/** Expand artboard + remap email slots to Figma v2 Florida layout. */
export function sanitizeBeallsV2FloridaEmailSvg(markup: string): string {
  let next = markup.replace(/\binfinite\b/g, "1");

  next = next.replace(/<svg\b([^>]*)>/, (_match, attrs: string) => {
    let nextAttrs = attrs
      .replace(/\swidth="[^"]*"/, ` width="${DST.width}"`)
      .replace(/\sheight="[^"]*"/, ` height="${DST.height}"`)
      .replace(/\sviewBox="[^"]*"/, ` viewBox="0 0 ${DST.width} ${DST.height}"`);
    if (!/\swidth=/.test(nextAttrs)) nextAttrs += ` width="${DST.width}"`;
    if (!/\sheight=/.test(nextAttrs)) nextAttrs += ` height="${DST.height}"`;
    if (!/\sviewBox=/.test(nextAttrs)) {
      nextAttrs += ` viewBox="0 0 ${DST.width} ${DST.height}"`;
    }
    return `<svg${nextAttrs}>`;
  });

  // Full-bleed cyan stage fill (was a letterboxed 1680×700 rect).
  next = next.replace(
    /(<rect\b)([^>]*\btransform="translate\(-197\)"[^>]*)(>)/,
    (_m, open: string, attrs: string, close: string) => {
      let nextAttrs = attrs
        .replace(/\btransform="[^"]*"/, "")
        .replace(/\bwidth="[^"]*"/, `width="${DST.width}"`)
        .replace(/\bheight="[^"]*"/, `height="${DST.height}"`);
      if (!/\bwidth=/.test(nextAttrs)) nextAttrs += ` width="${DST.width}"`;
      if (!/\bheight=/.test(nextAttrs)) nextAttrs += ` height="${DST.height}"`;
      return `${open}${nextAttrs}${close}`;
    },
  );

  next = next.replace(
    /(<clipPath\b[^>]*\bid="clip0_429_2850"[^>]*>\s*<rect\b)([^>]*)(>)/,
    (_m, open: string, attrs: string, close: string) => {
      const nextAttrs = attrs
        .replace(/\bwidth="[^"]*"/, `width="${DST.width}"`)
        .replace(/\bheight="[^"]*"/, `height="${DST.height}"`);
      return `${open}${nextAttrs}${close}`;
    },
  );

  next = rewriteEntranceKeyframes(next);
  next = rewriteGroupTransforms(next);

  void SRC;
  return next;
}

export const BEALLS_V2_FLORIDA_EMAIL_LAYOUT = {
  artboard: DST,
  scale: EMAIL_SCALE,
  placements: EMAIL_PLACEMENTS,
  /** Local email canvas height used for hover hit targets. */
  localWidth: 238,
  localHeight: 2105.747802734375 / EMAIL_SCALE,
} as const;
