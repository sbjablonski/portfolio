#!/usr/bin/env node
/**
 * Crop Bealls v2 full-frame exports into nav-free panel assets.
 * Removes top 80px (Navigation band) and saves to public/work/bealls/v2/panels/.
 */

import { execSync } from "node:child_process";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const FRAMES_DIR = path.join(ROOT, "public/work/bealls/v2/frames");
const PANELS_DIR = path.join(ROOT, "public/work/bealls/v2/panels");
const NAV_HEIGHT = 80;

const MOCKUP_SLUGS = [
  "04-brand-architecture",
  "06-kop",
  "08-social",
  "09-ooh",
  "10-posters",
  "11-bus-stop",
  "12-email",
  "14-florida-kop",
  "16-florida-social",
  "17-florida-ooh",
  "18-florida-digital",
  "19-florida-poster",
  "20-florida-email",
  "22-hc-kop",
  "24-hc-social",
  "25-hc-ooh",
  "26-hc-digital",
  "27-hc-poster",
  "28-hc-email",
];

await mkdir(PANELS_DIR, { recursive: true });

for (const slug of MOCKUP_SLUGS) {
  const source = path.join(FRAMES_DIR, `${slug}.png`);
  const dest = path.join(PANELS_DIR, `${slug}.png`);
  const placeholderDest = path.join(PANELS_DIR, `${slug}-placeholder.png`);

  execSync(
    `sips -c 704 1440 --cropOffset 0 ${NAV_HEIGHT} "${source}" --out "${dest}" >/dev/null`,
  );
  execSync(`sips -Z 40 "${dest}" --out "${placeholderDest}" >/dev/null`);
  console.log(`Panel ${slug}`);
}

console.log("Done.");
