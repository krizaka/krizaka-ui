import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";

// The heavy lock of the Mac says how many workers a push may start, in `VITEST_MAX_WORKERS` (krizaka-internal#8328). Turbo gives a task only
// the variables `turbo.json` names, and starts up to ten tasks at once: without the two rules below a push takes every core, whatever its
// share, and tests time out in files nobody touched. CI sets no such variable and keeps the defaults of its tools.
const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
const bin = mkdtempSync(join(tmpdir(), "turbo-workers-"));
const SHOWN = ["turbo", "vitest", "jest"];
for (const tool of [...SHOWN, "pnpm", "ast-grep", "krizaka-sg-ratchet", "krizaka-ratchet"]) {
  writeFileSync(join(bin, tool), SHOWN.includes(tool) ? '#!/bin/sh\necho "${0##*/} $*"\n' : "#!/bin/sh\n");
  chmodSync(join(bin, tool), 0o755);
}
after(() => rmSync(bin, { recursive: true }));

/** The task runners a package script starts, each one replaced by a program that prints its arguments. */
const commands = (path, script, env = {}) =>
  execFileSync("/bin/sh", ["-c", read(path).scripts[script]], { encoding: "utf8", env: { PATH: `${bin}:/bin`, ...env } })
    .trim()
    .split("\n");

it("the test task receives the number of workers the push was given", () => {
  assert.ok(read("turbo.json").tasks.test.passThroughEnv?.includes("VITEST_MAX_WORKERS"));
});

describe("under a slot of 3 workers", () => {
  const slot = { VITEST_MAX_WORKERS: "3" };

  it("one suite runs at a time with the slot's workers", () => {
    assert.deepEqual(commands("package.json", "dev:check", slot), [
      "turbo run lint typecheck --filter=...[origin/main] --filter=!@krizaka/site --filter=!@krizaka/storybook --concurrency=3",
      "turbo run test --filter=...[origin/main] --filter=!@krizaka/site --filter=!@krizaka/storybook --concurrency=1",
    ]);
    assert.deepEqual(commands("package.json", "test", slot), ["turbo run test --concurrency=1"]);
    assert.deepEqual(commands("packages/ui/package.json", "test", slot), ["vitest run --coverage", "jest --coverage --maxWorkers=3"]);
    assert.deepEqual(commands("packages/charts/package.json", "test", slot), ["vitest run --coverage", "jest --maxWorkers=3"]);
  });

  it("the checks that are one process each fill the slot", () => {
    assert.deepEqual(commands("package.json", "lint", slot), ["turbo run lint --concurrency=3"]);
    assert.deepEqual(commands("package.json", "typecheck", slot), ["turbo run typecheck --concurrency=3"]);
  });
});

it("without a slot, as on CI, each tool keeps its own default", () => {
  assert.deepEqual(commands("package.json", "lint"), ["turbo run lint"]);
  assert.deepEqual(commands("package.json", "typecheck"), ["turbo run typecheck"]);
  assert.deepEqual(commands("package.json", "dev:check"), [
    "turbo run lint typecheck --filter=...[origin/main] --filter=!@krizaka/site --filter=!@krizaka/storybook",
    "turbo run test --filter=...[origin/main] --filter=!@krizaka/site --filter=!@krizaka/storybook",
  ]);
  assert.deepEqual(commands("packages/ui/package.json", "test"), ["vitest run --coverage", "jest --coverage"]);
});
