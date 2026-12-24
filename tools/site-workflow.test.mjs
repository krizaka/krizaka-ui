// ui.krizaka.com on GitHub Pages (krizaka-internal#6255): site.yml calls the org's pages-site.yml, pinned, from the root of
// the workspace (the lockfile and pnpm's version live there), with the 6 GB heap of the export; it reports on every pull
// request and in the merge queue. The site's address is written once, in apps/site/lib/urls.ts: the workflows read it
// through apps/site/scripts/site-url.mjs, never as a literal.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

const read = (name) => readFileSync(new URL(`../.github/workflows/${name}`, import.meta.url), "utf8");
/** The workflow without its comments: what GitHub runs. */
const code = (text) => text.split("\n").filter((line) => !line.trimStart().startsWith("#")).map((line) => line.replace(/\s#\s.*$/, "")).join("\n");

describe("site.yml", () => {
  const site = code(read("site.yml"));

  it("calls the shared Pages workflow pinned by SHA", () => {
    assert.match(site, /uses: krizaka\/\.github\/\.github\/workflows\/pages-site\.yml@[0-9a-f]{40}\n/);
  });

  it("reports on pull requests and in the merge queue, deploys from main", () => {
    assert.match(site, /\n {2}pull_request:\s*(\{\})?\n/);
    assert.match(site, /\n {2}merge_group:/);
    assert.match(site, /\n {2}push:\n {4}branches: \[main\]/);
    assert.doesNotMatch(site, /paths:/, "a filtered check stays pending on the pull requests it skips");
  });

  it("builds the export from the workspace root with a 6 GB heap", () => {
    assert.match(site, /package-manager: pnpm/);
    assert.match(site, /build-command: NODE_OPTIONS=--max-old-space-size=6144 pnpm turbo run build --filter=@krizaka\/site\.\.\./);
    assert.match(site, /output-dir: apps\/site\/out/);
  });

  it("never passes NODE_OPTIONS through build-env: GitHub refuses it in $GITHUB_ENV (krizaka-internal#8013)", () => {
    assert.doesNotMatch(site, /build-env:[^\n]*NODE_OPTIONS/);
  });

  it("gives the build its 6 GB heap when the org workflow runs the command in bash (krizaka-internal#8013)", () => {
    const command = site.match(/build-command: (.+)\n/)[1];
    const bin = mkdtempSync(join(tmpdir(), "site-build-"));
    writeFileSync(join(bin, "pnpm"), '#!/bin/sh\nprintf "%s" "$NODE_OPTIONS"\n');
    chmodSync(join(bin, "pnpm"), 0o755);
    const env = { PATH: `${bin}:/usr/bin:/bin`, BUILD_COMMAND: command };
    const seen = execFileSync("bash", ["-euo", "pipefail", "-c", 'bash -euo pipefail -c "$BUILD_COMMAND"'], { env, encoding: "utf8" });
    assert.equal(seen, "--max-old-space-size=6144");
  });

  it("takes the custom domain from the site's one address", () => {
    assert.match(site, /node apps\/site\/scripts\/site-url\.mjs >> "\$GITHUB_OUTPUT"/);
    assert.match(site, /cname: \$\{\{ needs\.address\.outputs\.host \}\}/);
  });
});

describe("the site's address is never a literal in a workflow that reads it", () => {
  for (const name of ["site.yml", "docs-crawl.yml"]) {
    it(name, () => {
      const text = code(read(name));
      assert.doesNotMatch(text, /ui\.krizaka\.com/);
      assert.match(text, /apps\/site\/scripts\/site-url\.mjs/);
    });
  }
});
