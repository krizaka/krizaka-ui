#!/usr/bin/env node
/* Runs after `next build`: gives 404.html the font preloads of the English home. Next writes them on every page but not on the page of
   `globalNotFound`, and the faces are `display: optional` (nothing moves): without a preload, a first visit that starts on an unknown
   address is read in the system's face. Tested by tests/preload-404-fonts.test.mjs.
   Usage: node scripts/preload-404-fonts.mjs   (from apps/site) */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

/** `notFound` with the font preloads of `page` at the top of its head; as it is when it has them already. */
export function withFontPreloads(notFound, page) {
  const preloads = page.match(/<link rel="preload"[^>]*as="font"[^>]*>/g);
  if (!preloads) throw new Error("the page preloads no font: app/fonts.ts or Next has changed");
  return notFound.includes(preloads[0]) ? notFound : notFound.replace('<meta charSet="utf-8"/>', (charset) => charset + preloads.join(""));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = (name) => fileURLToPath(new URL(`../out/${name}`, import.meta.url));
  writeFileSync(file("404.html"), withFontPreloads(readFileSync(file("404.html"), "utf8"), readFileSync(file("en/index.html"), "utf8")));
  console.log("preload-404-fonts: 404.html preloads the site's faces");
}
