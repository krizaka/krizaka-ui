import { readFileSync } from "node:fs";
import { join } from "node:path";

import { cn } from "./cn";

describe("cn", () => {
  it("joins, skips the falsy values and lets the last conflicting class win", () => {
    expect(cn("px-2 py-1", false, null, undefined, ["text-sm", { "font-bold": true, italic: false }], "px-4")).toBe(
      "py-1 text-sm font-bold px-4",
    );
  });

  it("knows the preset's roles: a text colour does not remove a text size", () => {
    expect(cn("text-sm text-fg", "text-fg-secondary")).toBe("text-sm text-fg-secondary");
    expect(cn("bg-surface-1", "bg-accent")).toBe("bg-accent");
  });
});

describe("the material", () => {
  it("keeps a surface under its sheen and a fill under its shade; a shadow of the material replaces another", () => {
    expect(cn("bg-surface-2 bg-sheen")).toBe("bg-surface-2 bg-sheen");
    expect(cn("data-[selected]:bg-accent data-[selected]:bg-fill-shade")).toBe("data-[selected]:bg-accent data-[selected]:bg-fill-shade");
    expect(cn("shadow-raised inset-shadow-edge", "shadow-glow")).toBe("inset-shadow-edge shadow-glow");
  });
});

describe("the preset's type sizes", () => {
  // The names come from the preset itself: a size added there and forgotten in cn.ts fails here.
  const preset = readFileSync(join(import.meta.dirname, "../../tailwind/index.css"), "utf8");
  const sizes = [...new Set([...preset.matchAll(/--text-([a-z0-9]+(?:-[a-z0-9]+)*): var\(--kz-type-/g)].map((match) => `text-${match[1]}`))];

  it("keeps a type size beside a text colour", () => {
    expect(sizes).toEqual(expect.arrayContaining(["text-body-sm", "text-caption", "text-display-2xl", "text-mono-sm"]));
    for (const size of sizes) {
      expect(cn(size, "text-fg")).toBe(`${size} text-fg`);
      expect(cn("text-fg", size)).toBe(`text-fg ${size}`);
      expect(cn("text-sm", size)).toBe(size);
    }
  });

  it("lets a size replace the line height written before it, as it carries its own", () => {
    expect(cn("leading-none", "text-body-sm")).toBe("text-body-sm");
    expect(cn("text-body-sm", "leading-none")).toBe("text-body-sm leading-none");
  });
});
