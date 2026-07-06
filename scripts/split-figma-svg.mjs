#!/usr/bin/env node
/**
 * Split Figma Motion SVG exports into external photos + inline vector layers.
 *
 * Usage: node scripts/split-figma-svg.mjs <source.svg> <slug>
 */

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const [, , sourceArg, slugArg] = process.argv;

if (!sourceArg || !slugArg) {
  console.error("Usage: node scripts/split-figma-svg.mjs <source.svg> <slug>");
  process.exit(1);
}

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.resolve(sourceArg);
const coreScript = path.join(projectRoot, "scripts", "split-figma-svg-core.py");

const result = spawnSync(
  "python3",
  [coreScript, sourcePath, slugArg, projectRoot],
  { encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] },
);

if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  process.exit(result.status ?? 1);
}

console.log(result.stdout.trim());
