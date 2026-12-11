// The lint ratchet: lint runs it, the file holds the cognitive-complexity counter, and no package pins an old config.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));

test("the root lint script runs krizaka-ratchet", () => {
  assert.match(read("package.json").scripts.lint, /(^|&& )krizaka-ratchet($| )/);
});

test("lint-ratchet.json records the cognitive-complexity counter", () => {
  const { counters } = read("lint-ratchet.json");
  assert.ok(Number.isInteger(counters.cognitiveComplexity));
  assert.ok(Number.isInteger(counters.codeRules));
});

test("the recorded counters are not above the measured ones (<=)", () => {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const run = spawnSync("pnpm", ["exec", "krizaka-ratchet", "--json", "--root", root], { cwd: root, encoding: "utf8" });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  const { counters } = JSON.parse(run.stdout);
  for (const [name, { recorded, current }] of Object.entries(counters)) {
    assert.ok(recorded <= current, `${name}: recorded ${recorded} is above the measured ${current}: lower it`);
  }
});

test("no workspace package pins an @krizaka/config older than the root", () => {
  const min = (range) =>
    range
      .replace(/^[^\d]*/, "")
      .split(".")
      .map(Number);
  const root = min(read("package.json").devDependencies["@krizaka/config"]);
  const dirs = ["packages", "apps"].flatMap((d) =>
    readdirSync(new URL(`../${d}`, import.meta.url)).map((n) => `${d}/${n}/package.json`),
  );
  for (const file of dirs) {
    let pkg;
    try {
      pkg = read(file);
    } catch {
      continue;
    }
    const range = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.peerDependencies }["@krizaka/config"];
    if (range) assert.ok(min(range)[1] >= root[1], `${file} pins ${range}`);
  }
});
