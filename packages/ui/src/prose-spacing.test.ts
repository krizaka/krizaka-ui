import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(join(__dirname, "blocks.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** The body of the `@layer components { … }` blocks, where the prose spacing must live to lose to a utility class. */
function componentsLayer(): string {
  const out: string[] = [];
  for (const m of css.matchAll(/@layer components\s*\{/g)) {
    let depth = 1;
    let i = (m.index ?? 0) + m[0].length;
    const start = i;
    while (depth > 0 && i < css.length) {
      if (css[i] === "{") {
        depth += 1;
      }
      if (css[i] === "}") {
        depth -= 1;
      }
      i += 1;
    }
    out.push(css.slice(start, i - 1));
  }
  return out.join("\n");
}

describe("the prose spacing", () => {
  it("reaches paragraphs, lists and headings at any depth (a <section> wraps them), not only direct children", () => {
    const layer = componentsLayer();
    expect(layer).toMatch(/\.kz-tpl-prose[^{]*\bp\b[^{]*\{[^}]*margin/);
    expect(layer).not.toMatch(/\.kz-tpl-prose\s*>\s*(p|ul|ol)/);
    expect(layer).toMatch(/\.kz-tpl-prose[^{]*\bh2\b[^{]*\{[^}]*margin/);
    expect(layer).toMatch(/\.kz-tpl-prose[^{]*\bol\b[^{]*\{[^}]*list-style/);
  });

  it("sits in the components layer: a margin class a product sets (Tailwind utilities) still wins", () => {
    expect(css).not.toMatch(/^\.kz-tpl-prose\s*>\s*(p|ul|ol)/m);
    expect(componentsLayer()).toContain(".kz-tpl-prose");
  });
});
