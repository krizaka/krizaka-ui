// The site's address as the workflows read it (scripts/site-url.mjs): from lib/urls.ts, in the $GITHUB_OUTPUT format, so
// site.yml (the Pages CNAME) and docs-crawl.yml (the crawled host) never write ui.krizaka.com themselves.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { siteOutputs } from "../scripts/site-url.mjs";

test("an address gives its url and its host, one output per line", () => {
  assert.equal(siteOutputs("https://docs.example.org"), "url=https://docs.example.org\nhost=docs.example.org\n");
});

test("run as a script, it prints the address of ui.krizaka.com", () => {
  const script = fileURLToPath(new URL("../scripts/site-url.mjs", import.meta.url));
  const printed = execFileSync(process.execPath, ["--disable-warning=ExperimentalWarning", script], { encoding: "utf8" });
  assert.equal(printed, "url=https://ui.krizaka.com\nhost=ui.krizaka.com\n");
});
