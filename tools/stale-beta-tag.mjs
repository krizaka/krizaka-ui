// Is the `beta` tag of a package behind its `latest`? Read by tools/publish-packages.sh (krizaka-internal#8839).
// Reads `npm view <package> dist-tags --json` on stdin. exit 0 = stale, the tag goes; exit 1 = no beta, or a beta of the next version.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const numbers = (version) => version.split("-")[0].split(".").map(Number);

/** A beta of 2.0.0 comes before 2.0.0: it is behind as soon as `latest` reaches its numbers. */
export function isStaleBeta({ beta, latest }) {
  if (!beta || !latest) return false;
  const [ours, theirs] = [numbers(beta), numbers(latest)];
  const at = ours.findIndex((n, i) => n !== theirs[i]);
  return at === -1 || ours[at] < theirs[at];
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  process.exit(isStaleBeta(JSON.parse(readFileSync(0, "utf8") || "{}")) ? 0 : 1);
}
