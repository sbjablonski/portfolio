#!/usr/bin/env node
/**
 * Export Bealls v2 frame rasters from Figma MCP download_assets responses.
 *
 * Usage (after fetching export URLs from Figma MCP):
 *   node scripts/export-bealls-v2-frames.mjs --url <export-url> --out public/work/bealls/v2/frames/02-intro.webp
 *
 * Batch manifest: lib/bealls/v2/frames.ts (29 frames, node IDs listed there).
 *
 * Recommended export settings from Figma:
 *   defaultFormat: png at scale 1 (1440w), convert to WebP with:
 *   cwebp -q 80 input.png -o public/work/bealls/v2/frames/NN-slug.webp
 *
 * Motion frames: audit Figma — most v2 frames are flat compositions; no SVG re-export unless
 * timeline animation is still desired in-browser (see plan Phase 5).
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const urlIndex = args.indexOf("--url");
const outIndex = args.indexOf("--out");

if (urlIndex === -1 || outIndex === -1) {
  console.error(
    "Usage: node scripts/export-bealls-v2-frames.mjs --url <export-url> --out <dest-path>",
  );
  process.exit(1);
}

const url = args[urlIndex + 1];
const out = args[outIndex + 1];

const response = await fetch(url);
if (!response.ok) {
  throw new Error(`Failed to fetch ${url}: ${response.status}`);
}

const buffer = Buffer.from(await response.arrayBuffer());
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, buffer);
console.log(`Wrote ${out} (${buffer.length} bytes)`);
