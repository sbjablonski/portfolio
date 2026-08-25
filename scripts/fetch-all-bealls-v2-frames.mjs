#!/usr/bin/env node
/**
 * Download Bealls v2 panel exports (content nodes only — no Navigation/Footer).
 * Falls back to cropping full-frame PNGs (top 80px nav band removed).
 *
 * Usage: node scripts/fetch-all-bealls-v2-frames.mjs
 * Prefer panel node IDs in lib/bealls/v2/figma-exports.json over frame roots.
 */

import { execSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const MAP_PATH = path.join(ROOT, "lib/bealls/v2/figma-exports.json");
const OUT_DIR = path.join(ROOT, "public/work/bealls/v2/panels");
const NAV_HEIGHT = 80;

function toPlaceholder(pngPath, placeholderPath) {
  execSync(`sips -Z 40 "${pngPath}" --out "${placeholderPath}" >/dev/null 2>&1`);
}

/** Crop Navigation band from accidental full-frame export. */
function stripNavBand(pngPath) {
  const tmp = `${pngPath}.tmp.png`;
  execSync(
    `sips -c 704 1440 --cropOffset 0 ${NAV_HEIGHT} "${pngPath}" --out "${tmp}" >/dev/null`,
  );
  execSync(`mv "${tmp}" "${pngPath}"`);
}

const exportsMap = JSON.parse(await readFile(MAP_PATH, "utf8"));
await mkdir(OUT_DIR, { recursive: true });

let totalBytes = 0;

for (const [slug, url] of Object.entries(exportsMap)) {
  const pngPath = path.join(OUT_DIR, `${slug}.png`);
  const placeholderPath = path.join(OUT_DIR, `${slug}-placeholder.png`);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${slug}: HTTP ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(pngPath, buffer);
  stripNavBand(pngPath);
  toPlaceholder(pngPath, placeholderPath);
  totalBytes += buffer.length;
  console.log(`Exported ${slug} (${buffer.length} bytes)`);
}

console.log(`Done. Source total: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
