import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { isStaleBeta } from "./stale-beta-tag.mjs";

test("a beta older than latest is stale, a newer one is not", () => {
  for (const [beta, latest] of [["2.0.0-beta.6", "5.19.0"], ["0.1.0-beta.2", "0.2.9"], ["5.19.0-beta.1", "5.19.0"], ["5.9.0-beta.1", "5.19.0"]])
    assert.equal(isStaleBeta({ beta, latest }), true, `${beta} ${latest}`);
  for (const tags of [{ beta: "6.0.0-beta.1", latest: "5.19.0" }, { beta: "5.19.1-beta.1", latest: "5.19.0" }, { latest: "5.19.0" }, { beta: "1.0.0-beta.1" }, {}])
    assert.equal(isStaleBeta(tags), false, JSON.stringify(tags));
});

test("the command answers with its exit code, and no answer from npm removes nothing", () => {
  const ask = (input) => spawnSync(process.execPath, [fileURLToPath(new URL("./stale-beta-tag.mjs", import.meta.url))], { input }).status;
  assert.equal(ask('{"beta":"2.0.0-beta.6","latest":"5.19.0"}'), 0);
  assert.equal(ask('{"latest":"5.19.0"}'), 1);
  assert.equal(ask(""), 1);
});

test("the publish step removes the tag, never a version, and a refusal never stops a release", () => {
  const script = readFileSync(new URL("./publish-packages.sh", import.meta.url), "utf8");
  assert.match(script, /stale-beta-tag\.mjs/);
  assert.match(script, /npm dist-tag rm "\$name" beta \|\| echo "::warning::/);
  assert.doesNotMatch(script, /npm unpublish/);
});
