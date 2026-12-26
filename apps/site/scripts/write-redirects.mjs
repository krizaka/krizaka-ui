#!/usr/bin/env node
/* Runs after `next build`: reads the export itself and gives every English page a file at its address of before /en, every retired
   page a file at its three addresses, and `/` its door (lib/redirects.ts says what is in them). The feed is copied, not redirected:
   a feed reader follows no HTML. A file Next wrote is never touched. Tested by tests/redirects.test.mjs.
   Usage: node scripts/write-redirects.mjs   (from apps/site) */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { redirectFiles, RETIRED } from "../lib/redirects.ts";
import { SITE_URL } from "../lib/urls.ts";

const PAGE = "index.html";
const FEED = path.join("changelog", "feed.xml");

/** The English pages of an export, without their language: `/`, `/components/button`… */
function englishPaths(out) {
  if (!existsSync(path.join(out, "en", PAGE))) throw new Error(`${path.join(out, "en", PAGE)} is missing: the export has no English home`);
  return readdirSync(path.join(out, "en"), { recursive: true })
    .filter((file) => path.basename(file) === PAGE)
    .map((file) => `/${path.dirname(file).split(path.sep).join("/")}`)
    .map((folder) => (folder === "/." ? "/" : folder))
    .sort((a, b) => a.localeCompare(b));
}

/** Writes the files that are not there yet, and says how many. */
export function writeRedirects(out, retired = RETIRED) {
  const pageAt = (address) => readFileSync(path.join(out, address, PAGE), "utf8");
  const missing = [...redirectFiles(SITE_URL, englishPaths(out), pageAt, retired)].filter(([file]) => !existsSync(path.join(out, file)));
  for (const [file, html] of missing) {
    mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
    writeFileSync(path.join(out, file), html);
  }
  if (existsSync(path.join(out, "en", FEED)) && !existsSync(path.join(out, FEED))) {
    mkdirSync(path.join(out, path.dirname(FEED)), { recursive: true });
    copyFileSync(path.join(out, "en", FEED), path.join(out, FEED));
  }
  return missing.length;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const written = writeRedirects(fileURLToPath(new URL("../out", import.meta.url)));
  console.log(`write-redirects: ${written} old addresses lead to their page`);
}
