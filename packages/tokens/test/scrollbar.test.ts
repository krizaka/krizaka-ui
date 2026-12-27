import { join } from "node:path";

import { parseColor } from "../scripts/appearance.mjs";
import { compile, load, loadBrands } from "../scripts/build.mjs";
import { contrast } from "../scripts/color.mjs";

// The thumb of a scroll bar is a control (WCAG 1.4.11): it is seen at rest on every surface, and the pointer makes it
// stronger. Chromium shifts the thumb under the pointer by itself, towards white or its dark grey, whichever is the farther
// from its colour: the muted ink went from 5.2:1 to 2.9:1, so the token stays on the page's side of the middle. The product
// register sets its own (blocks.css of @krizaka/ui, measured in product-register.test.tsx).
const root = join(import.meta.dirname, "..");
const { tokens } = compile(load(join(root, "src/tokens")), loadBrands(join(root, "src/brands")));
type Mode = "dark" | "light";

function token(name: string, mode: Mode) {
  const found = (tokens as { name: string; dark: string; light?: string }[]).find((t) => t.name === name);
  if (!found) {
    throw new Error(`no token ${name}`);
  }
  return parseColor(mode === "light" ? (found.light ?? found.dark) : found.dark);
}
const DARK_GREY = parseColor("#202124"); // Chromium's dark end
const WHITE = parseColor("#ffffff");

describe("--kz-scrollbar, the thumb of every scroll bar", () => {
  it.each(["dark", "light"] as const)("%s: is at least 3:1 at rest on every surface", (mode) => {
    for (const n of [0, 1, 2, 3]) {
      expect(contrast(token("scrollbar", mode), token(`surface-${n}`, mode)), `surface-${n}`).toBeGreaterThanOrEqual(3);
    }
  });

  it.each([["dark", WHITE, DARK_GREY], ["light", DARK_GREY, WHITE]] as const)("%s: gets stronger, never weaker, under the pointer", (mode, away, toPage) => {
    const thumb = token("scrollbar", mode);
    expect(contrast(thumb, away)).toBeGreaterThan(contrast(thumb, toPage));
  });
});
