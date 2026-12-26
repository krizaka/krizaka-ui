// The JavaScript build runs tsup's configs one after another (scripts/build-js.mjs): tsup alone builds every config of
// the array at once, each declaration build with its own TypeScript program, and @krizaka/ui's two largest (9 GB and
// 6 GB) side by side passed 15 GB, the 16 GB of a CI runner (exit 137 on krizaka-ui#1041, twice).
// @vitest-environment node
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { build } from "tsup";
import ts from "typescript";
import { afterAll, describe, expect, it } from "vitest";

import configs from "../tsup.config.ts";
import { buildInTurn } from "./build-js.mjs";
import { PKG } from "./registry.mjs";

describe("buildInTurn", () => {
  it("starts a config only once the one before has finished", async () => {
    const events = [];
    const build = async (options) => {
      events.push(`start ${options.name}`);
      await new Promise((resolve) => setTimeout(resolve, 5));
      events.push(`end ${options.name}`);
    };
    await buildInTurn([{ name: "a" }, { name: "b" }, { name: "c" }], build);
    expect(events).toEqual(["start a", "end a", "start b", "end b", "start c", "end c"]);
  });

  it("passes each config whole, and never lets tsup load the config file again (it would build the whole array)", async () => {
    const seen = [];
    await buildInTurn([{ entry: { cn: "src/cn.ts" }, dts: true }], async (options) => seen.push(options));
    expect(seen).toEqual([{ entry: { cn: "src/cn.ts" }, dts: true, config: false }]);
  });

  it("stops at the first config that fails, with its error", async () => {
    const built = [];
    const boom = new Error("dts failed");
    const build = async (options) => {
      if (options.name === "b") throw boom;
      built.push(options.name);
    };
    await expect(buildInTurn([{ name: "a" }, { name: "b" }, { name: "c" }], build)).rejects.toBe(boom);
    expect(built).toEqual(["a"]);
  });
});

describe("the package's build", () => {
  it("runs tsup through build-js.mjs, never the bare `tsup` that builds every config at once", () => {
    const { scripts } = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8"));
    expect(scripts.build).toContain("node scripts/build-js.mjs");
    expect(scripts.build).not.toMatch(/(^|&&\s*)tsup(\s|$)/);
  });

  it("finishes before the package's tests start: they read dist/, which the build first deletes (turbo.json)", () => {
    const { tasks } = JSON.parse(readFileSync(join(PKG, "turbo.json"), "utf8"));
    expect(tasks.test?.dependsOn).toEqual(expect.arrayContaining(["^build", "build"]));
  });
});

describe("a beta, built and installed (`@krizaka/ui/beta/<name>`)", () => {
  // Inside the package, so that the fixture finds React and its types as a real trial does.
  mkdirSync(join(PKG, "node_modules", ".cache"), { recursive: true });
  const home = mkdtempSync(join(PKG, "node_modules", ".cache", "beta-"));
  afterAll(() => rmSync(home, { recursive: true, force: true }));
  const write = (file, text) => {
    mkdirSync(dirname(join(home, file)), { recursive: true });
    writeFileSync(join(home, file), text);
  };
  const betas = configs.find((config) => "beta/list-shift" in config.entry);

  /** What TypeScript says of a consumer file, the package read through its `exports`. */
  const errorsOf = (file, text) => {
    write(file, text);
    const program = ts.createProgram([join(home, file)], { strict: true, noEmit: true, skipLibCheck: true, jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2023, types: [] });
    return ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, " "));
  };

  it("resolves with its types, as a client module, from the line a trial adds to package.json and tsup.config.ts", async () => {
    write("src/beta/wave/index.tsx", 'export type WaveProps = { step: number };\nexport function Wave({ step }: WaveProps) {\n  return <p>{step}</p>;\n}\n');
    await buildInTurn([{ ...betas, entry: { "beta/wave": join(home, "src/beta/wave/index.tsx") }, outDir: join(home, "dist"), silent: true }], build);
    const { exports } = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8"));
    const line = JSON.parse(JSON.stringify(exports["./beta/list-shift"]).replaceAll("list-shift", "wave"));
    write("node_modules/@krizaka/ui/package.json", JSON.stringify({ name: "@krizaka/ui", type: "module", exports: { "./beta/wave": line } }));
    cpSync(join(home, "dist"), join(home, "node_modules/@krizaka/ui/dist"), { recursive: true });

    expect(readFileSync(join(home, "dist/beta/wave.js"), "utf8")).toMatch(/^"use client";/);
    const use = (step) => `import { Wave, type WaveProps } from "@krizaka/ui/beta/wave";\nconst props: WaveProps = { step: ${step} };\nexport const page = <Wave {...props} />;\n`;
    expect(errorsOf("right.tsx", use("2"))).toEqual([]);
    expect(errorsOf("wrong.tsx", use('"two"')).join()).toMatch(/not assignable to type 'number'/);
  }, 90_000);
});
