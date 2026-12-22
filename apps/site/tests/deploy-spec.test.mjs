// The DigitalOcean build of ui.krizaka.com (krizaka-internal#6915): the buildpack's Node no longer ships corepack, so the
// build command installs pnpm itself, at the version package.json pins, and never calls `corepack`.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const buildCommand = read("../deploy/app.yaml").match(/^\s*build_command:\s*(.+)$/m)?.[1] ?? "";

test("the build command does not need a bundled corepack", () => {
  assert.ok(buildCommand.length > 0, "build_command is set");
  assert.doesNotMatch(buildCommand, /corepack/);
});

test("pnpm is installed before it runs, at the packageManager version of package.json", () => {
  const pinned = JSON.parse(read("../../../package.json")).packageManager;
  assert.match(pinned, /^pnpm@\d+\.\d+\.\d+$/);
  const install = buildCommand.indexOf("npm install -g");
  assert.ok(install >= 0, "pnpm comes from npm");
  assert.ok(install < buildCommand.indexOf("pnpm install --frozen-lockfile"), "installed before first use");
  assert.ok(buildCommand.includes(`require('./package.json').packageManager`), "version read from packageManager");
});

test("the build still installs frozen and builds the site", () => {
  assert.match(buildCommand, /pnpm install --frozen-lockfile/);
  assert.match(buildCommand, /pnpm turbo run build --filter=@krizaka\/site\.\.\./);
});

// Every DigitalOcean app spec of the repository (a `.do/` folder or a `deploy/app*.yaml`), not only the site's.
const specs = execFileSync("git", ["ls-files", "*.yaml", "*.yml"], { cwd: new URL("../../../", import.meta.url), encoding: "utf8" })
  .split("\n")
  .filter((file) => /(^|\/)(\.do|deploy)\/[^/]*\.ya?ml$/.test(file));

test("no app spec of the repository builds with `corepack enable`", () => {
  assert.ok(specs.includes("apps/site/deploy/app.yaml"), "the site's app spec is found");
  for (const spec of specs) {
    assert.doesNotMatch(read(`../../../${spec}`), /corepack/, `${spec} must not call corepack`);
  }
});
