import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(import.meta.dirname, "..");
const DIST = join(import.meta.dirname, "..", "..", "dist");

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

describe("the composer never reaches a public page (ADR-007 §5, §7)", () => {
  it("no source of the public shop entries imports the composer", () => {
    const offenders = walk(join(SRC, "shop"))
      .filter((f) => /\.tsx?$/.test(f) && !/\.(test|stories)\.tsx?$/.test(f))
      .filter((f) => /(from|import\()\s*"[^"]*shop-composer/.test(readFileSync(f, "utf8")))
      .map((f) => relative(SRC, f));
    expect(offenders).toEqual([]);
  });

  it("no built public entry of the shop holds the composer's code or imports its entry", () => {
    if (!existsSync(DIST)) return; // the source check above is the guard before a build; `pnpm build` then checks the output
    const entries = [join(DIST, "shop.js"), ...(existsSync(join(DIST, "shop")) ? readdirSync(join(DIST, "shop")).filter((f) => f.endsWith(".js")).map((f) => join(DIST, "shop", f)) : [])];
    for (const file of entries) {
      const code = readFileSync(file, "utf8");
      expect(code, relative(DIST, file)).not.toMatch(/@krizaka\/ui\/shop-composer|\.\/shop-composer|ShopComposer|applyCommand|HISTORY_LIMIT/);
    }
  });

  it("the page's side of the preview bridge is in `@krizaka/ui/shop`, and imports no React", () => {
    const source = readFileSync(join(SRC, "shop", "preview.ts"), "utf8");
    expect(source).not.toMatch(/from "react"|from "\.\.\/(button|dialog|radio-group)/);
  });
});

describe("the television is downloaded by a page that draws it (krizaka-internal#8263)", () => {
  /** The modules a file loads at once: its static imports, types left out, through the package's own entries and relative files. */
  const loadedAtOnce = (entry: string, seen = new Set<string>()): Set<string> => {
    if (seen.has(entry) || !existsSync(entry)) {
      return seen;
    }
    seen.add(entry);
    const code = readFileSync(entry, "utf8");
    for (const [, names, from] of code.matchAll(/^(?:import|export)\s+(?!type\b)([^;"]*?)\s*(?:from\s+)?"([^"]+)";/gm)) {
      const values = names!.replace(/^[^{]*\{|\}.*$/g, "").split(",").map((n) => n.trim()).filter(Boolean);
      if (names!.includes("{") && values.length > 0 && values.every((n) => n.startsWith("type "))) {
        continue;
      }
      const target = from!.startsWith("@krizaka/ui/") ? join(SRC, from!.slice("@krizaka/ui/".length)) : join(entry, "..", from!);
      if (!from!.startsWith(".") && !from!.startsWith("@krizaka/ui/")) {
        continue;
      }
      const file = [`${target}.tsx`, `${target}.ts`, join(target, "index.ts"), join(target, "index.tsx")].find((f) => existsSync(f));
      if (file) {
        loadedAtOnce(file, seen);
      }
    }
    return seen;
  };

  it.each(["hero", "video"])("shop/%s loads no television with the page", (section) => {
    const files = [...loadedAtOnce(join(SRC, "shop", section, "index.ts"))].map((f) => relative(SRC, f));
    expect(files).toContain(join("shop", "tv", "shop-tv.tsx"));
    expect(files.filter((f) => f.startsWith("retro-tv") || f.startsWith("video-player"))).toEqual([]);
  });

  it("the reader above sees a television that is imported at once", () => {
    const files = [...loadedAtOnce(join(SRC, "retro-tv", "index.ts"))].map((f) => relative(SRC, f));
    expect(files).toContain(join("retro-tv", "retro-tv.tsx"));
  });
});
