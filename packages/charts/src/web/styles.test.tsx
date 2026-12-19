// The charts' stylesheet, two ways: inline (the default — React 19 hoists one `<style href="krizaka-charts">`), or a
// file the app imports (`@krizaka/charts/charts.css`) under `ChartsProvider styles="external"`, for a page whose content
// security policy refuses inline styles (`style-src 'self'`). Every web example of the registry is a chart, a card or a
// KPI as a product writes it: each one is rendered both ways.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";

import { ChartCard, KpiStat } from "../card";
import { mockWidth } from "../test/setup";
import { ChartsProvider } from "./context";
import { CSS } from "./styles";

const PKG = join(import.meta.dirname, "..", "..");
const EXAMPLES_DIR = join(PKG, "registry", "examples");
// Every documented component has `src/meta/<name>.ts` and its web examples in `registry/examples/<name>/*.tsx`.
const COMPONENTS = readdirSync(join(PKG, "src", "meta"))
  .filter((file) => file.endsWith(".ts") && file !== "types.ts")
  .map((file) => file.replace(/\.ts$/, ""));
const EXAMPLE_NAMES = COMPONENTS.flatMap((component) =>
  readdirSync(join(EXAMPLES_DIR, component))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => `${component}/${file.replace(/\.tsx$/, "")}`),
);
const EXAMPLES = await Promise.all(
  EXAMPLE_NAMES.map(async (name) => {
    const module = (await import(join(EXAMPLES_DIR, `${name}.tsx`))) as { default: ComponentType };
    return { name, Example: module.default };
  }),
);
const INLINE = 'data-href="krizaka-charts"';

beforeEach(() => mockWidth(640, 320));

describe("the stylesheet file", () => {
  it("is exported as @krizaka/charts/charts.css and is the CSS the charts embed", () => {
    const pkg = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8")) as { exports: Record<string, unknown> };
    expect(pkg.exports["./charts.css"]).toBe("./dist/charts.css");
    expect(readFileSync(join(PKG, "dist", "charts.css"), "utf8")).toBe(CSS);
  });
});

describe('ChartsProvider styles="external"', () => {
  it("covers every chart, card and KPI of the package", () => {
    const covered = new Set(EXAMPLES.map(({ name }) => name.split("/")[0]));
    expect(COMPONENTS.filter((name) => !covered.has(name))).toEqual([]);
    expect(COMPONENTS).toEqual(expect.arrayContaining(["line-chart", "bar-chart", "chart", "chart-card", "kpi-stat", "credit-usage"]));
  });

  it("no chart, card or KPI renders a <style> element", () => {
    const styled = EXAMPLES.filter(({ Example }) =>
      renderToString(
        <ChartsProvider styles="external">
          <Example />
        </ChartsProvider>,
      ).includes("<style"),
    );
    expect(styled.map(({ name }) => name)).toEqual([]);
  });

  it("puts no stylesheet in the document's head in the browser either", () => {
    render(
      <ChartsProvider styles="external" locale="fr-FR">
        <ChartCard title="Tâches par jour">
          <KpiStat label="Tâches" value={39} previous={30} data={[12, 18, 9]} />
        </ChartCard>
      </ChartsProvider>,
    );
    expect(document.querySelector("style[data-href='krizaka-charts']")).toBeNull();
  });
});

describe("the default stays inline", () => {
  it("an app that changes nothing gets the charts' <style> in every chart, card and KPI", () => {
    const unstyled = EXAMPLES.filter(({ Example }) => !renderToString(<Example />).includes(INLINE));
    expect(unstyled.map(({ name }) => name)).toEqual([]);
    const kpi = renderToString(
      <ChartsProvider locale="fr-FR">
        <KpiStat label="Jobs" value={39} />
      </ChartsProvider>,
    );
    expect(kpi).toContain(`<style data-precedence="default" ${INLINE}>${CSS}</style>`);
  });
});
