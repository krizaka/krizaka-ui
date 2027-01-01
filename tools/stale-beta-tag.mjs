// A `beta` tag behind `latest` sends its readers majors back: the tag goes, every version stays (krizaka-internal#8839).
// Run by release.yml after the publish: only NODE_AUTH_TOKEN may move a tag (trusted publishing covers the publish alone). A refusal is a
// warning: an old tag never stops a release.
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const isPrerelease = (version) => version.includes("-");
const numbers = (version) => version.split("-")[0].split(".").map(Number);

/** A beta of 2.0.0 comes before 2.0.0: it is behind as soon as `latest` reaches its numbers. */
export function isStaleBeta({ beta, latest }) {
  if (!beta || !latest) {
    return false;
  }
  const [ours, theirs] = [numbers(beta), numbers(latest)];
  const at = ours.findIndex((n, i) => n !== theirs[i]);
  return at === -1 ? isPrerelease(beta) && !isPrerelease(latest) : ours[at] < theirs[at];
}

/** Removes the stale beta tag of each package, through `npm(args)` which answers `{ status, stdout }`. Returns what to say. */
export function removeStaleBetas(packages, npm) {
  return packages.flatMap((name) => {
    const seen = npm(["view", name, "dist-tags", "--json"]);
    if (seen.status !== 0 || !isStaleBeta(JSON.parse(seen.stdout || "{}"))) {
      return [];
    }
    const removed = npm(["dist-tag", "rm", name, "beta"]).status === 0;
    return [removed ? `${name}: old beta tag removed` : `::warning::${name}: its old beta tag is still there`];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const published = readdirSync("packages")
    .map((dir) => JSON.parse(readFileSync(`packages/${dir}/package.json`, "utf8")))
    .filter((manifest) => !manifest.private);
  const env = { ...process.env, "npm_config_//registry.npmjs.org/:_authToken": process.env.NODE_AUTH_TOKEN };
  // npm as Node ships it, never whatever the PATH finds first: this call holds the token.
  const cli = join(dirname(process.execPath), "../lib/node_modules/npm/bin/npm-cli.js");
  const npm = (args) => spawnSync(process.execPath, [cli, ...args], { env, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
  for (const line of removeStaleBetas(published.map(({ name }) => name), npm)) {
    console.log(line);
  }
}
