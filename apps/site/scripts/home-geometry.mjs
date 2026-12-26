#!/usr/bin/env node
/* The tests of the export (tests/export/*.test.mjs, node:test), on the served folder `out/`: the addresses, the frame, the home, in a
   real browser (Playwright) with axe.

   Usage: node scripts/home-geometry.mjs --base http://localhost:4600 [--playwright <path>] [--axe <path to axe.min.js>] */

import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback());
const base = flag("--base", () => "http://localhost:4600").replace(/\/$/, "");
const playwright = flag("--playwright", () => "playwright");
const axe = flag("--axe", () => createRequire(import.meta.url).resolve("axe-core/axe.min.js"));

const folder = fileURLToPath(new URL("../tests/export/", import.meta.url));
const files = readdirSync(folder).filter((file) => file.endsWith(".test.mjs")).map((file) => `${folder}${file}`);
const env = { ...process.env, SITE_EXPORT_BASE: base, SITE_EXPORT_PLAYWRIGHT: playwright, SITE_EXPORT_AXE: axe };
process.exit(spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=spec", ...files], { stdio: "inherit", env }).status ?? 1);
