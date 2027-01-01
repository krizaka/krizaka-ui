import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { isStaleBeta, removeStaleBetas } from "./stale-beta-tag.mjs";

test("a beta older than latest is stale, a newer one is not", () => {
  for (const [beta, latest] of [["2.0.0-beta.6", "5.19.0"], ["0.1.0-beta.2", "0.2.9"], ["5.19.0-beta.1", "5.19.0"], ["5.9.0-beta.1", "5.19.0"]])
    assert.equal(isStaleBeta({ beta, latest }), true, `${beta} ${latest}`);
  for (const tags of [{ beta: "6.0.0-beta.1", latest: "5.19.0" }, { beta: "5.19.1-beta.1", latest: "5.19.0" }, { latest: "5.19.0" }, { beta: "1.0.0-beta.1" }, { beta: "1.0.0-beta.2", latest: "1.0.0-beta.1" }, { beta: "1.0.0", latest: "1.0.0" }, {}])
    assert.equal(isStaleBeta(tags), false, JSON.stringify(tags));
});

test("only the stale tags are removed, never a version, and a refusal is a warning", () => {
  const tags = { old: { beta: "2.0.0-beta.6", latest: "5.19.0" }, kept: { beta: "2.0.0-beta.6", latest: "5.19.0" }, next: { beta: "6.0.0-beta.1", latest: "5.19.0" } };
  const calls = [];
  const npm = ([verb, ...args]) => {
    if (verb === "view") return tags[args[0]] ? { status: 0, stdout: JSON.stringify(tags[args[0]]) } : { status: 1, stdout: "" };
    calls.push([verb, ...args].join(" "));
    return { status: args[1] === "kept" ? 1 : 0 };
  };
  assert.deepEqual(removeStaleBetas(["old", "kept", "next", "unknown"], npm), ["old: old beta tag removed", "::warning::kept: its old beta tag is still there"]);
  assert.deepEqual(calls, ["dist-tag rm old beta", "dist-tag rm kept beta"]);
});

test("the release runs it once every version is on npm, and it never stops the release", () => {
  const workflow = readFileSync(new URL("../.github/workflows/release.yml", import.meta.url), "utf8");
  assert.ok(workflow.indexOf("tools/check-published.sh") < workflow.indexOf("tools/stale-beta-tag.mjs"));
  const step = workflow.slice(workflow.indexOf("- name: No beta tag behind latest"));
  assert.match(step.slice(0, step.indexOf("\n\n")), /continue-on-error: true[\s\S]*NODE_AUTH_TOKEN: \$\{\{ secrets\.NPM_TOKEN \}\}/);
});
