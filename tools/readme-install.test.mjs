// The README of a package is its page on npm: its install commands give the current version, never a pre-release tag left
// behind (until 2027-01 `@krizaka/ui@beta` installed 2.0.0-beta.6 while 5.18.0 was published).
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";

const packages = resolve(import.meta.dirname, "..", "packages");
const PINNED = /\b(?:npm|pnpm|yarn|bun)\s+(?:i|install|add)\b.*@krizaka\/[a-z0-9-]+@(?:beta|next|alpha|rc|\d)/;

test("a pre-release tag in an install command is seen", () => {
  assert.match("npm install @krizaka/ui@beta tailwindcss", PINNED);
  assert.doesNotMatch("npm install @krizaka/ui @krizaka/tailwind tailwindcss", PINNED);
});

test("no package README installs a pre-release or a fixed version of ours", () => {
  const readmes = readdirSync(packages).map((name) => join(packages, name, "README.md")).filter((file) => existsSync(file));
  assert.ok(readmes.length > 0);
  const pinned = readmes.flatMap((file) => readFileSync(file, "utf8").split("\n").filter((line) => PINNED.test(line)).map((line) => `${file}: ${line}`));
  assert.deepEqual(pinned, []);
});
