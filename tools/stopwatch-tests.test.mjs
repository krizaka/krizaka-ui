// A test never times itself against a short limit: a busy machine then refuses a push that broke nothing
// (krizaka-internal#8347). It compares the work done, or leaves room no healthy run ever fills.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SHORTEST_LIMIT_MS = 5000;
/** Delivery under a second is what the bus promises (its README): the time is the subject, against real servers. */
const TIME_IS_THE_SUBJECT = ["packages/realtime/test/bus.integration.test.ts"];

const ELAPSED = /\.now\(\) - \w+\)?(?:\.toBeLessThan\(| < )([\d_]+)/;

/** The limit, in milliseconds, a line of a test holds a clock to; undefined when it reads no clock. */
function limitOf(line) {
  const written = ELAPSED.exec(line)?.[1];
  return written && Number(written.replaceAll("_", ""));
}

/** The lines of a file that hold a clock to a limit a busy machine can pass. */
function stopwatches(path) {
  const lines = readFileSync(`${ROOT}/${path}`, "utf8").split("\n");
  return lines.flatMap((line, at) => (limitOf(line) < SHORTEST_LIMIT_MS ? [`${path}:${at + 1}`] : []));
}

test("limitOf reads the limit of both ways to write an elapsed time", () => {
  const written = (clock, limit) => `${clock}.now() - start${limit}`;
  assert.equal(limitOf(`expect(${written("Date", ").toBeLessThan(1_000);")}`), 1000);
  assert.equal(limitOf(`assert.ok(${written("performance", " < 500);")}`), 500);
  assert.equal(limitOf("expect(slate.h).toBeLessThan(180);"), undefined);
});

test("no test holds a wall clock to less than five seconds", () => {
  const files = execFileSync("git", ["ls-files", "*.test.*", "*.spec.*"], { cwd: ROOT, encoding: "utf8" }).split("\n");
  const judged = files.filter((path) => path && !TIME_IS_THE_SUBJECT.includes(path));
  assert.deepEqual(judged.flatMap(stopwatches), []);
});
