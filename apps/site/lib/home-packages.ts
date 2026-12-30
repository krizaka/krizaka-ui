import { readFileSync } from "node:fs";
import path from "node:path";

/* The packages of Krizaka UI, in the order of the home: where each is documented here. Their words are messages
   (`home.packages.rows`), their versions each package's own. */
export const PACKAGES = [
  { id: "ui", path: "/components" },
  { id: "tokens", path: "/foundations/tokens" },
  { id: "tailwind", path: "/packages/tailwind" },
  { id: "fonts", path: "/foundations/typography" },
  { id: "icons", path: "/foundations/icons" },
  { id: "charts", path: "/components/line-chart" },
  { id: "intl", path: "/packages/intl" },
  { id: "i18n", path: "/packages/i18n" },
  { id: "query", path: "/packages/query" },
  { id: "realtime", path: "/packages/realtime" },
  { id: "push", path: "/packages/push" },
  { id: "app-config", path: "/packages/app-config" },
] as const;

/** The packages with their name on npm and the version of their `package.json` in `folder`, the workspace's `packages/`. */
export function homePackages(folder = path.join(process.cwd(), "..", "..", "packages")) {
  return PACKAGES.map((one) => {
    const { name, version } = JSON.parse(readFileSync(path.join(folder, one.id, "package.json"), "utf8")) as { name: string; version: string };
    return { ...one, name, version };
  });
}
