// The package as a product installs it: packed, installed alone (with React 19) in an empty folder, then used from
// there: a chart rendered on the server (Node, no DOM) gives its frame, summary and data table; the registry's JSON
// and compiled examples resolve; `import "@krizaka/charts/charts.css"` survives a webpack production build (a
// `sideEffects: false` package would see it dropped). Run by `pnpm --filter @krizaka/charts publint` after the build.
import { resolve } from "node:path";

import { installedAlone } from "../../../tools/workspace-pack.mjs";

const check = `import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { LineChart } from "@krizaka/charts/line";
import { Funnel } from "@krizaka/charts/funnel";
const data = [{ m: "2026-04", v: 182000 }, { m: "2026-05", v: 164000 }, { m: "2026-06", v: 231000 }];
const html = renderToString(createElement(LineChart, { title: "Earnings", data, x: "m", y: "v", yLabel: "Earnings", format: { style: "money", currency: "EUR" } }));
assert.ok(html.includes("Line chart, 3 (Apr 2026 – Jun 2026).") && html.includes("<table") && html.includes("€2,310.00"), "a line chart renders on the server");
const funnel = renderToString(createElement(Funnel, { title: "Sign-up", data: [{ s: "Visit", n: 100 }, { s: "Sign-up", n: 20 }], label: "s", value: "n" }));
assert.ok(funnel.includes("Visit → Sign-up 20%"), "an ECharts chart renders its frame on the server without loading ECharts");
console.log("✓ @krizaka/charts installed alone: charts render on the server with their summary and table");
const { readFileSync, writeFileSync } = await import("node:fs");
const { fileURLToPath } = await import("node:url");
const css = readFileSync(fileURLToPath(import.meta.resolve("@krizaka/charts/charts.css")), "utf8");
assert.ok(html.includes(css), "@krizaka/charts/charts.css is the stylesheet the charts render inline");
const { ChartsProvider } = await import("@krizaka/charts/provider");
assert.ok(!renderToString(createElement(ChartsProvider, { styles: "external" }, createElement(LineChart, { title: "Earnings", data, x: "m", y: "v" }))).includes("<style"), "no <style> under styles external");
console.log("✓ @krizaka/charts/charts.css resolves; under ChartsProvider styles=\\"external\\" a chart renders no <style>");
const { default: registry } = await import("@krizaka/charts/registry/index", { with: { type: "json" } });
const { default: line } = await import("@krizaka/charts/registry/line-chart", { with: { type: "json" } });
const { default: Example } = await import("@krizaka/charts/registry/examples/line-chart/creator-earnings");
assert.equal(registry.name, "@krizaka/charts");
assert.ok(line.web.examples.length > 0 && line.native.examples.length > 0 && line.web.props.length > 0, "an item carries its examples and props");
assert.equal(typeof Example, "function", "a compiled example is a component");
console.log("✓ the registry (" + registry.items.length + " components) and its examples resolve from the package");
const { default: webpack } = await import("webpack");
writeFileSync("app.js", 'import "@krizaka/charts/charts.css";\\n');
const stats = await new Promise((done, fail) =>
  webpack({ mode: "production", entry: "./app.js", context: process.cwd(), experiments: { css: true }, output: { path: process.cwd() + "/out" } }, (error, result) => (error ? fail(error) : done(result))),
);
assert.ok(!stats.hasErrors(), stats.toString("errors-only"));
const bundled = Object.keys(stats.compilation.assets).find((name) => name.endsWith(".css"));
assert.ok(bundled && readFileSync("out/" + bundled, "utf8").includes(".kzc-sr{"), "webpack (production) dropped import \\"@krizaka/charts/charts.css\\": the package's sideEffects must list *.css");
console.log("✓ import \\"@krizaka/charts/charts.css\\" survives a webpack production build");
`;

process.stdout.write(installedAlone(resolve(import.meta.dirname, ".."), { extra: ["react@19", "react-dom@19", "webpack@5"], script: check }));
