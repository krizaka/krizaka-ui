// krizaka-internal#8511: the scroll bar of the family is one rule of @krizaka/tailwind. A component either leaves its bar to that
// rule or hides it on purpose; it never draws its own, and a bar is hidden with the standard property: in Chromium the shared
// rule switches `::-webkit-scrollbar` off, so a bar hidden by it alone would come back.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const SRC = import.meta.dirname;

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return sources(path);
    }
    return /\.(css|tsx?)$/.test(name) && !/\.(test|stories)\.tsx?$|meta\.ts$/.test(name) ? [path] : [];
  });
}
const files = sources(SRC).map((path) => ({ file: relative(SRC, path), text: readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "") }));
const styled = files.filter(({ text }) => /scrollbar-(width|color)\s*:|::-webkit-scrollbar/.test(text));

describe("the scroll bars of the components", () => {
  it("no component draws its own bar: it hides it on purpose, or leaves it to the shared rule", () => {
    const drawn = styled.flatMap(({ file, text }) => [...text.matchAll(/scrollbar-(?:width|color)\s*:\s*([\w-]+)|::-webkit-scrollbar-[\w-]+/g)].filter((m) => m[1] !== "none").map((m) => `${file}: ${m[0]}`));
    expect(drawn).toEqual([]);
  });

  it("a bar hidden with ::-webkit-scrollbar is hidden with scrollbar-width: none too", () => {
    const hidden = styled.filter(({ text }) => text.includes("::-webkit-scrollbar"));
    expect(hidden.length).toBeGreaterThan(0);
    for (const { file, text } of hidden) {
      const count = (re: RegExp) => [...text.matchAll(re)].length;
      expect(count(/scrollbar-width\s*:\s*none/g), file).toBeGreaterThanOrEqual(count(/::-webkit-scrollbar/g));
    }
  });
});
