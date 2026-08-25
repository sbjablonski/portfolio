#!/usr/bin/env node
/**
 * Batch-download Bealls v2 frame PNG exports (requires pre-collected Figma MCP export URLs).
 * Generates placeholder WebP copies from PNG when cwebp is unavailable (macOS sips fallback).
 *
 * node scripts/batch-fetch-bealls-v2-frames.mjs
 */

import { execSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = "public/work/bealls/v2/frames";

/** slug -> Figma MCP export URL (png, scale 1). Populate via download_assets. */
const EXPORTS = {
  "02-intro":
    "https://www.figma.com/api/mcp/asset/a4d8dbb2-4a1b-4661-bedc-9d895a0cf55a.png",
};

async function download(slug, url) {
  const pngPath = path.join(OUT_DIR, `${slug}.png`);
  const webpPath = path.join(OUT_DIR, `${slug}.webp`);
  const placeholderPath = path.join(OUT_DIR, `${slug}-placeholder.webp`);

  const response = await fetch(url);
  if (!response.ok) throw new Error(`${slug}: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(pngPath, buffer);

  try {
    execSync(`cwebp -q 80 "${pngPath}" -o "${webpPath}"`, { stdio: "ignore" });
  } catch {
    execSync(
      `sips -s format webp "${pngPath}" --out "${webpPath}" >/dev/null 2>&1`,
    );
  }

  try {
    execSync(
      `cwebp -q 40 -resize 40 0 "${pngPath}" -o "${placeholderPath}"`,
      { stdio: "ignore" },
    );
  } catch {
    execSync(
      `sips -Z 40 "${pngPath}" --out "${placeholderPath}" >/dev/null 2>&1`,
    );
  }

  console.log(`Exported ${slug}`);
}

for (const [slug, url] of Object.entries(EXPORTS)) {
  await download(slug, url);
}
