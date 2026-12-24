// The native brand marks: KrizakaMark, SovkoraMark, VerikoraMark, FoliovivMark, ProductMark.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, jest, test } from "@jest/globals";
import { render, screen } from "@testing-library/react-native";
import * as React from "react";

import { FoliovivMark } from "./FoliovivMark";
import { KrizakaMark } from "./KrizakaMark";
import { ProductMark } from "./ProductMark";
import { SovkoraMark } from "./SovkoraMark";
import { VerikoraMark } from "./VerikoraMark";

// The shapes as plain views that keep their props, so the tests read what each mark draws.
jest.mock("react-native-svg", () => {
  const actual = jest.requireActual<Record<string, unknown>>("react-native-svg");
  const { createElement } = jest.requireActual<typeof import("react")>("react");
  const { View } = jest.requireActual<typeof import("react-native")>("react-native");
  const shape = (testID: string) => (props: object) => createElement(View, { testID, ...props });
  return { __esModule: true, ...actual, Path: shape("svg-path"), Circle: shape("svg-circle") };
});

describe("marks", () => {
  test.each([
    ["Krizaka", KrizakaMark],
    ["Sovkora", SovkoraMark],
    ["Verikora", VerikoraMark],
    ["Folioviv", FoliovivMark],
  ])("%s is an image with a title, hidden without one", async (name, Mark) => {
    await render(<Mark title={name} animated={false} />);
    expect(screen.getByRole("image", { name })).toBeOnTheScreen();
    await render(<Mark animated={false} />);
    expect(screen.queryByRole("image")).toBeNull();
  });

  test("ProductMark picks the mark by id", async () => {
    await render(<ProductMark id="sovkora" title="Sovkora" size={24} />);
    expect(screen.getByRole("image", { name: "Sovkora" })).toBeOnTheScreen();
    await render(<ProductMark id="verikora" title="Verikora" size={24} />);
    expect(screen.getByRole("image", { name: "Verikora" })).toBeOnTheScreen();
    await render(<ProductMark id="folioviv" title="Folioviv" size={24} />);
    expect(screen.getByRole("image", { name: "Folioviv" })).toBeOnTheScreen();
    await render(<ProductMark id="krizaka" title="Krizaka" />);
    expect(screen.getByRole("image", { name: "Krizaka" })).toBeOnTheScreen();
    await render(<ProductMark id="kridoc" title="Kridoc" />);
    expect(screen.getByRole("image", { name: "Kridoc" })).toBeOnTheScreen();
  });
});

/** The chosen SVG of a mark (the web's `marks/official/`): its paths' data in order, and the colours it paints them. */
const official = (file: string) => readFileSync(join(__dirname, "../marks/official", `${file}.svg`), "utf8");
const pathsOf = (svg: string) => [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
const paintsOf = (svg: string) => [...svg.matchAll(/ (?:fill|stroke)="(#[0-9a-f]{6})"/g)].map((m) => m[1]);

describe("the Agents mark (krizaka-internal#7459)", () => {
  test("ProductMark draws `agents` with the Agents drawing: the weaver's A, its strand cut through the legs", async () => {
    await render(<ProductMark id="agents" title="Krizaka Agents" theme="light" size={96} animated={false} />);
    expect(screen.getByRole("image", { name: "Krizaka Agents" })).toBeOnTheScreen();
    const svg = official("agents-light");
    expect(screen.getAllByTestId("svg-path").map((p) => p.props.d)).toEqual(pathsOf(svg));
    expect(screen.getAllByTestId("svg-circle").map((c) => [c.props.cx, c.props.cy, c.props.r])).toEqual([
      [200, 134, 34],
      [190, 127, 6.5],
    ]);
    const painted = [...screen.getAllByTestId("svg-path"), ...screen.getAllByTestId("svg-circle")].flatMap((s) => [s.props.fill, s.props.stroke]);
    for (const colour of new Set(paintsOf(svg))) {
      expect(painted).toContain(colour);
    }
  });

  test("in dark, the Agents gold of the dark drawing; below 32 pt, its small drawing", async () => {
    await render(<ProductMark id="agents" title="Krizaka Agents" theme="dark" size={96} animated={false} />);
    const painted = screen.getAllByTestId("svg-path").flatMap((p) => [p.props.fill, p.props.stroke]);
    expect(painted).toContain("#c9a24a");
    expect(painted).not.toContain("#64501a");
    await render(<ProductMark id="agents" title="Krizaka Agents" theme="dark" size={16} animated={false} />);
    expect(screen.getAllByTestId("svg-path").map((p) => p.props.d)).toEqual(pathsOf(official("agents-small-dark")));
  });
});
