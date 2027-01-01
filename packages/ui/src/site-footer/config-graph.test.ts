import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/** The value imports of a module: a type import leaves the build. */
const imports = (file: string) => [...readFileSync(resolve(import.meta.dirname, file), "utf8").matchAll(/^(?:import|export)(?! type)[^;]*? from "([^"]+)"/gm)].map((m) => m[1]);

describe("@krizaka/ui/site-footer/config", () => {
  it("loads no client module: its data only", () => {
    expect(imports("config/index.ts")).toEqual(["../footer-config", "../org-footer"]);
    expect(imports("footer-config.ts")).toEqual([]);
    expect(imports("org-footer.ts")).toEqual(["react"]);
  });
});
