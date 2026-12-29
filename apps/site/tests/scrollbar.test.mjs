/* krizaka-internal#8511: the scroll bar of the family is one rule of @krizaka/tailwind. The site hides a bar on purpose or leaves it to that
   rule; it never draws its own. */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const APP = join(import.meta.dirname, "..", "app");
const sheets = readdirSync(APP, { recursive: true }).filter((file) => file.endsWith(".css"));

test("the site draws no scroll bar of its own", () => {
  assert.ok(sheets.includes("globals.css"));
  const drawn = sheets.flatMap((file) =>
    [...readFileSync(join(APP, file), "utf8").matchAll(/scrollbar-(?:width|color)\s*:\s*([\w-]+)|::-webkit-scrollbar-[\w-]+/g)]
      .filter((found) => found[1] !== "none")
      .map((found) => `${file}: ${found[0]}`),
  );
  assert.deepEqual(drawn, []);
});

test("the site takes the shared scroll bar: its stylesheet imports the preset", () => {
  assert.match(readFileSync(join(APP, "globals.css"), "utf8"), /@import "@krizaka\/tailwind";/);
});
