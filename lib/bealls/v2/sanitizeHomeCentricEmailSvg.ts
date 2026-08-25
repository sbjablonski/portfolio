/** Remap HCEmailMockups.svg (1268×700) onto Figma v2 HC email (782:55555 / 1440×784). */

const SRC = { width: 1268, height: 700 } as const;
const DST = { width: 1440, height: 784 } as const;

/** Source email canvas width → Figma HomeCentric E-mail width (matches Bealls/Florida). */
const EMAIL_SCALE = 318 / 238;

type EmailPlacement = {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
};

/**
 * SVG group ids → Bealls-aligned email columns (same X band as 782:42926 /
 * 782:45675). Y keeps each export’s visible slice after scale.
 */
const EMAIL_PLACEMENTS: readonly EmailPlacement[] = [
  {
    id: "HomeCentric_E-mail_bottom",
    from: { x: 259, y: 65.918 },
    to: { x: 283, y: 82 },
  },
  {
    id: "HomeCentric_E-mail_2",
    from: { x: 514, y: -38.082 },
    to: {
      x: 617,
      y: 82 + EMAIL_SCALE * (-38.082 - 65.918),
    },
  },
  {
    id: "HomeCentric_E-mail_top",
    from: { x: 769, y: -0.0820312 },
    to: {
      x: 951,
      y: 82 + EMAIL_SCALE * (-0.0820312 - 65.918),
    },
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
    next = next.replace(
      pattern,
      `$1${placementTransform(email.to.x, email.to.y)}$2`,
    );
  }
  return next;
}

/** Expand artboard + remap email slots to Figma v2 Home Centric layout. */
export function sanitizeBeallsV2HomeCentricEmailSvg(markup: string): string {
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

  next = next.replace(
    /(<rect\b)([^>]*\bid="Home_Centric_-_Email_Mockups_bg_0"[^>]*)(>)/,
    (_m, open: string, attrs: string, close: string) => {
      const nextAttrs = attrs
        .replace(/\bwidth="[^"]*"/, `width="${DST.width}"`)
        .replace(/\bheight="[^"]*"/, `height="${DST.height}"`);
      return `${open}${nextAttrs}${close}`;
    },
  );

  next = next.replace(
    /(<clipPath\b[^>]*\bid="clip0_599_5260"[^>]*>\s*<rect\b)([^>]*)(>)/,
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

export const BEALLS_V2_HOME_CENTRIC_EMAIL_LAYOUT = {
  artboard: DST,
  scale: EMAIL_SCALE,
  placements: EMAIL_PLACEMENTS,
} as const;
