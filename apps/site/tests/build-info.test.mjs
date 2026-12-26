import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { buildInfo } from "../scripts/build-info.mjs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const sha = "0123456789abcdef0123456789abcdef01234567";

test("the build id is the commit, or « local » when none is bound", () => {
  assert.deepEqual(buildInfo(sha.toUpperCase()), { commit: sha });
  assert.deepEqual(buildInfo(undefined), { commit: "local" });
  assert.deepEqual(buildInfo("not-a-sha"), { commit: "local" });
});

test("the deploy binds APP_COMMIT at build time and /build.json serves it statically", () => {
  assert.match(read("deploy/app.yaml"), /key: APP_COMMIT\s+value: \$\{_self\.COMMIT_HASH\}\s+scope: BUILD_TIME/);
  assert.match(read("app/build.json/route.ts"), /dynamic = "force-static"/);
  assert.match(read("app/build.json/route.ts"), /process\.env\.APP_COMMIT/);
});

/* turbo hides from a task every variable it does not declare: the live site answered « local » (krizaka-internal#8465). */
test("turbo hands APP_COMMIT to the site's build, and a build of another commit is never replayed from its cache", () => {
  const { extends: from, tasks } = JSON.parse(read("turbo.json"));
  assert.deepEqual(from, ["//"]);
  assert.deepEqual(tasks.build.env, ["APP_COMMIT"]);
});

test("the post-deploy workflow waits for the pushed commit on the live site and the IndexNow key file is served", () => {
  const workflow = readFileSync(new URL("../../../.github/workflows/post-deploy.yml", import.meta.url), "utf8");
  assert.match(workflow, /version-url: https:\/\/ui\.krizaka\.com\/build\.json/);
  assert.match(workflow, /expect: \$\{\{ github\.sha \}\}/);
  const id = /indexnow-key: ([0-9a-f]{32})/.exec(workflow)?.[1];
  assert.ok(id, "an IndexNow key");
  assert.ok(readdirSync(new URL("../public/", import.meta.url)).includes(`${id}.txt`));
  assert.equal(read(`public/${id}.txt`).trim(), id);
});

/* The site stayed frozen for a month and nobody was told: the alert step had no key (krizaka-internal#8465). */
test("the post-deploy workflow passes the org app key, so a red check is filed in krizaka-internal and never here", () => {
  const workflow = readFileSync(new URL("../../../.github/workflows/post-deploy.yml", import.meta.url), "utf8");
  assert.match(workflow, /^ {4}secrets:\n {6}RELEASE_APP_PRIVATE_KEY: \$\{\{ secrets\.RELEASE_APP_PRIVATE_KEY \}\}/m);
  assert.doesNotMatch(workflow, /issues: write/);
});
