#!/usr/bin/env node
/* The address of ui.krizaka.com for the workflows, read from its one place (lib/urls.ts, SITE_URL): a `url=` and a `host=`
   line, the format of $GITHUB_OUTPUT. site.yml gives the host to GitHub Pages as the CNAME; docs-crawl.yml crawls the url
   unless a run names another base. Tested by tests/site-url.test.mjs.
   Usage: node apps/site/scripts/site-url.mjs >> "$GITHUB_OUTPUT" */
import { pathToFileURL } from "node:url";

import { SITE_URL } from "../lib/urls.ts";

/** `https://ui.krizaka.com` → `url=https://ui.krizaka.com` and `host=ui.krizaka.com`, one per line. */
export function siteOutputs(url) {
  return `url=${url}\nhost=${new URL(url).host}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.stdout.write(siteOutputs(SITE_URL));
}
