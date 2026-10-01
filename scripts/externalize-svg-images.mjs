#!/usr/bin/env node
/**
 * Externalize base64 rasters embedded in Figma Motion panel SVGs.
 *
 * For every `<image href="data:...">` in public/motion/*.svg and
 * public/work/bealls/v2/**\/*.svg:
 *   - decode + content-hash the bytes (dedups photos shared across panels)
 *   - resolve the rendered size via pattern → use → rect, downsize for 2x DPR
 *   - encode to AVIF under public/motion/images/<hash>.avif
 *   - rewrite the href in place (width/height/preserveAspectRatio untouched,
 *     so the `<use transform="scale(1/w 1/h)">` math is unchanged)
 *
 * Also emits lib/motion/panelImages.ts mapping each SVG path to its image
 * URLs so the runtime can warm them before injecting the markup.
 *
 * Idempotent: images whose href is already external are left alone.
 *
 * Usage: node scripts/externalize-svg-images.mjs [--dry-run] [--max-edge=2000]
 */

import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import sharp from "sharp";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC_DIR = join(ROOT, "public");
/** Panel SVG locations: v1 scroll panels + v2 frame-story panels. */
const SVG_ROOTS = [
  { dir: join(PUBLIC_DIR, "motion"), recursive: false },
  { dir: join(PUBLIC_DIR, "work", "bealls", "v2"), recursive: true },
];
const IMAGE_DIR = join(PUBLIC_DIR, "motion", "images");
const IMAGE_URL_BASE = "/motion/images";
const MANIFEST_PATH = join(ROOT, "lib", "motion", "panelImages.ts");

/** Widest the 1268/1440 viewBox panels render (frame story is 1440). */
const MAX_RENDERED_PX = 1440;
const DPR = 2;
/** Hover zooms scale cells slightly; leave headroom so they stay crisp. */
const HOVER_HEADROOM = 1.1;
const DEFAULT_MAX_EDGE = 2000;
const FALLBACK_MAX_EDGE = 1600;

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const maxEdgeArg = [...args].find((a) => a.startsWith("--max-edge="));
const MAX_EDGE = maxEdgeArg
  ? Number.parseInt(maxEdgeArg.split("=")[1], 10)
  : DEFAULT_MAX_EDGE;

const TAG_RE = /<(image|pattern|use|rect|path|svg)\b[^>]*>/g;
const ATTR_RE = /([\w:-]+)="([^"]*)"/g;

function parseAttrs(tag) {
  const attrs = {};
  for (const m of tag.matchAll(ATTR_RE)) attrs[m[1]] = m[2];
  return attrs;
}

function hrefOf(attrs) {
  return attrs["xlink:href"] ?? attrs.href ?? "";
}

function parseScale(transform) {
  const m = /scale\(\s*([-\d.eE]+)(?:[\s,]+([-\d.eE]+))?\s*\)/.exec(
    transform ?? "",
  );
  if (!m) return null;
  const sx = Number.parseFloat(m[1]);
  const sy = m[2] === undefined ? sx : Number.parseFloat(m[2]);
  return { sx, sy };
}

function parseViewBox(svgTag) {
  const vb = parseAttrs(svgTag).viewBox;
  if (!vb) return null;
  const [, , w, h] = vb.trim().split(/[\s,]+/).map(Number);
  return { width: w, height: h };
}

/**
 * Resolve the rendered size (SVG user units) of each embedded image by
 * walking rect(fill=url(#pattern)) → pattern → use(href=#image).
 */
function resolveRenderedSizes(markup) {
  const svgTag = /<svg\b[^>]*>/.exec(markup)?.[0];
  const viewBox = svgTag ? parseViewBox(svgTag) : null;

  const images = new Map(); // id → { width, height }
  const patternUses = new Map(); // patternId → [{ imageId, sx, sy }]
  const fillTargets = new Map(); // patternId → [{ width, height }]

  let currentPattern = null;
  for (const m of markup.matchAll(/<\/?(image|pattern|use|rect|path)\b[^>]*>/g)) {
    const tag = m[0];
    const name = m[1];
    const closing = tag.startsWith("</");

    if (name === "pattern") {
      if (closing) {
        currentPattern = null;
      } else {
        currentPattern = parseAttrs(tag).id ?? null;
        if (currentPattern && !patternUses.has(currentPattern)) {
          patternUses.set(currentPattern, []);
        }
      }
      continue;
    }
    if (closing) continue;

    const attrs = parseAttrs(tag);

    if (name === "image") {
      if (attrs.id) {
        images.set(attrs.id, {
          width: Number.parseFloat(attrs.width),
          height: Number.parseFloat(attrs.height),
        });
      }
      continue;
    }

    if (name === "use" && currentPattern) {
      const target = hrefOf(attrs).replace(/^#/, "");
      const scale = parseScale(attrs.transform) ?? { sx: NaN, sy: NaN };
      patternUses.get(currentPattern).push({ imageId: target, ...scale });
      continue;
    }

    if (name === "rect" || name === "path") {
      const fill = /url\(#([^)]+)\)/.exec(attrs.fill ?? "");
      if (!fill) continue;
      const width = Number.parseFloat(attrs.width);
      const height = Number.parseFloat(attrs.height);
      if (!Number.isFinite(width) || !Number.isFinite(height)) continue;
      if (!fillTargets.has(fill[1])) fillTargets.set(fill[1], []);
      fillTargets.get(fill[1]).push({ width, height });
    }
  }

  const rendered = new Map(); // imageId → max { width, height } in user units
  for (const [patternId, uses] of patternUses) {
    const targets = fillTargets.get(patternId) ?? [];
    for (const use of uses) {
      const img = images.get(use.imageId);
      if (!img) continue;
      for (const t of targets) {
        // image spans (imgW * sx) of the bbox, bbox is the rect
        const sx = Number.isFinite(use.sx) ? use.sx : 1 / img.width;
        const sy = Number.isFinite(use.sy) ? use.sy : 1 / img.height;
        const w = img.width * sx * t.width;
        const h = img.height * sy * t.height;
        const prev = rendered.get(use.imageId);
        rendered.set(use.imageId, {
          width: Math.max(prev?.width ?? 0, w),
          height: Math.max(prev?.height ?? 0, h),
        });
      }
    }
  }

  return { viewBox, images, rendered };
}

function targetPixels(imageId, { viewBox, images, rendered }) {
  const intrinsic = images.get(imageId);
  const r = rendered.get(imageId);
  if (!intrinsic) return null;

  if (!r || !viewBox) {
    return fitLongestEdge(intrinsic, FALLBACK_MAX_EDGE);
  }

  const pxPerUnit = (MAX_RENDERED_PX / viewBox.width) * DPR * HOVER_HEADROOM;
  const want = { width: r.width * pxPerUnit, height: r.height * pxPerUnit };
  // Larger axis ratio so neither dimension is undersized; never upscale.
  const s = Math.min(
    1,
    Math.max(want.width / intrinsic.width, want.height / intrinsic.height),
    MAX_EDGE / Math.max(intrinsic.width, intrinsic.height),
  );
  return {
    width: Math.max(1, Math.round(intrinsic.width * s)),
    height: Math.max(1, Math.round(intrinsic.height * s)),
  };
}

function fitLongestEdge(size, maxEdge) {
  const longest = Math.max(size.width, size.height);
  const s = Math.min(1, maxEdge / longest);
  return {
    width: Math.max(1, Math.round(size.width * s)),
    height: Math.max(1, Math.round(size.height * s)),
  };
}

function hashBytes(buf) {
  return createHash("sha1").update(buf).digest("hex").slice(0, 12);
}

function fmtBytes(n) {
  if (n >= 1024 * 1024) return `${(n / 1024 / 1024).toFixed(2)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${n} B`;
}

async function encodeAvif(buf, target, hasAlpha) {
  return sharp(buf, { failOn: "none" })
    .rotate()
    .resize(target.width, target.height, {
      fit: "inside",
      withoutEnlargement: true,
    })
    .avif({
      quality: hasAlpha ? 70 : 55,
      effort: 5,
      chromaSubsampling: hasAlpha ? "4:4:4" : "4:2:0",
    })
    .toBuffer();
}

async function listSvgs(dir, recursive) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      if (recursive) out.push(...(await listSvgs(full, true)));
    } else if (e.isFile() && e.name.endsWith(".svg")) {
      out.push(full);
    }
  }
  return out;
}

/** URL path the browser requests for a file under public/. */
function publicUrl(path) {
  return `/${relative(PUBLIC_DIR, path).split("\\").join("/")}`;
}

async function main() {
  const svgFiles = (
    await Promise.all(SVG_ROOTS.map((r) => listSvgs(r.dir, r.recursive)))
  )
    .flat()
    .sort();

  // Pass 1: collect every embedded image, with max target size across files.
  /** hash → { buf, target, mime, files: Set } */
  const pending = new Map();
  /** url → { path, markup, replacements: [{ href, hash }], external: Set<url> } */
  const perFile = new Map();

  for (const path of svgFiles) {
    const name = publicUrl(path);
    const markup = await readFile(path, "utf8");
    const sizes = resolveRenderedSizes(markup);
    const replacements = [];
    const external = new Set();

    for (const m of markup.matchAll(/<image\b[^>]*>/g)) {
      const tag = m[0];
      const attrs = parseAttrs(tag);
      const href = hrefOf(attrs);

      if (!href.startsWith("data:")) {
        if (href.startsWith(`${IMAGE_URL_BASE}/`)) external.add(href);
        continue;
      }

      const comma = href.indexOf(",");
      const meta = href.slice(5, comma);
      const mime = meta.split(";")[0];
      const buf = Buffer.from(href.slice(comma + 1), "base64");
      const hash = hashBytes(buf);
      const target =
        targetPixels(attrs.id, sizes) ??
        fitLongestEdge(
          { width: Number(attrs.width), height: Number(attrs.height) },
          FALLBACK_MAX_EDGE,
        );

      const prev = pending.get(hash);
      if (prev) {
        prev.target = {
          width: Math.max(prev.target.width, target.width),
          height: Math.max(prev.target.height, target.height),
        };
        prev.files.add(name);
      } else {
        pending.set(hash, { buf, target, mime, files: new Set([name]) });
      }
      replacements.push({ href, hash });
    }

    perFile.set(name, { path, markup, replacements, external });
  }

  if (pending.size === 0) {
    console.log("No embedded images found; nothing to do.");
  }

  // Pass 2: encode each unique image once.
  if (!dryRun) await mkdir(IMAGE_DIR, { recursive: true });
  const outputs = new Map(); // hash → { url, bytes, width, height }
  let imageBytesIn = 0;
  let imageBytesOut = 0;

  for (const [hash, item] of pending) {
    const meta = await sharp(item.buf, { failOn: "none" }).metadata();
    const hasAlpha = Boolean(meta.hasAlpha) && item.mime !== "image/jpeg";
    const fileName = `${hash}.avif`;
    const outPath = join(IMAGE_DIR, fileName);
    const url = `${IMAGE_URL_BASE}/${fileName}`;

    // Always re-encode: a re-export may need a larger target for the same bytes.
    const encoded = await encodeAvif(item.buf, item.target, hasAlpha);
    const outBytes = encoded.length;
    if (!dryRun) await writeFile(outPath, encoded);

    imageBytesIn += item.buf.length;
    imageBytesOut += outBytes;
    outputs.set(hash, { url, bytes: outBytes });

    console.log(
      `  ${fileName}  ${meta.width}x${meta.height} → ≤${item.target.width}x${item.target.height}` +
        `  ${fmtBytes(item.buf.length)} → ${fmtBytes(outBytes)}` +
        `  [${[...item.files].map((f) => f.split("/").pop()).join(", ")}]`,
    );
  }

  // Pass 3: rewrite SVGs and build manifest.
  const manifest = {};
  let svgBytesIn = 0;
  let svgBytesOut = 0;

  console.log("\nSVG files:");
  for (const [name, info] of perFile) {
    let next = info.markup;
    const urls = new Set(info.external);

    for (const { href, hash } of info.replacements) {
      const { url } = outputs.get(hash);
      next = next.split(href).join(url);
      urls.add(url);
    }

    svgBytesIn += Buffer.byteLength(info.markup);
    svgBytesOut += Buffer.byteLength(next);

    if (urls.size > 0) {
      manifest[name] = [...urls].sort();
    }

    if (!dryRun && next !== info.markup) {
      await writeFile(info.path, next);
    }

    console.log(
      `  ${name.padEnd(52)} ${fmtBytes(Buffer.byteLength(info.markup)).padStart(9)} → ${fmtBytes(Buffer.byteLength(next)).padStart(8)}` +
        `  (${info.replacements.length} externalized, ${urls.size} total images)`,
    );
  }

  const manifestSource = `/**
 * GENERATED by scripts/externalize-svg-images.mjs — do not edit.
 * External raster URLs referenced by each inline motion panel SVG, used to
 * warm the images before the markup is injected.
 */
export const PANEL_IMAGES: Readonly<Record<string, readonly string[]>> = ${JSON.stringify(manifest, null, 2)};

/** Image URLs for an SVG src (query string ignored). */
export function panelImagesFor(svgSrc: string): readonly string[] {
  const path = svgSrc.split("?")[0] ?? svgSrc;
  return PANEL_IMAGES[path] ?? [];
}
`;

  if (!dryRun) await writeFile(MANIFEST_PATH, manifestSource);

  console.log(
    `\nSVG total:    ${fmtBytes(svgBytesIn)} → ${fmtBytes(svgBytesOut)}` +
      `\nImages total: ${fmtBytes(imageBytesIn)} (embedded) → ${fmtBytes(imageBytesOut)} (${pending.size} unique AVIF)` +
      `\nManifest:     ${relative(ROOT, MANIFEST_PATH)}${dryRun ? "\n(dry run — nothing written)" : ""}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
