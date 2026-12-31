import { readFileSync } from "node:fs";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import StorageExample from "../../../registry/examples/beta/place-map/storage";
import { axeViolations } from "../../test/axe";
import { stubClock } from "../../test/frames";
import { type MapPlace, PlaceMap } from "./index";

const places: MapPlace[] = [
  { id: "here", name: "Here", stage: "planned", status: "Planned", detail: "Soon.", position: [-73.57, 45.5] },
  { id: "there", name: "There", stage: "later", status: "Possible later", position: [2.35, 48.86] },
  { id: "far", name: "Far", stage: "later", status: "Possible later", position: [151.2, -33.9] },
];
const pins = (root: ParentNode) => [...root.querySelectorAll<HTMLElement>(".kz-where-pin")];
const marked = (root: ParentNode) => [...root.querySelectorAll<HTMLElement>("[data-marked]")].map((one) => one.dataset.place);
const line = (name: string) => screen.getAllByText(name).find((one) => one.tagName === "STRONG")!;

describe("PlaceMap", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("the server renders the land, the pins and the list", () => {
    const page = document.createElement("div");
    page.innerHTML = renderToStaticMarkup(<PlaceMap places={places} />);
    expect(page.querySelector("path")?.getAttribute("d")).toMatch(/^M\d/);
    expect(pins(page).map((pin) => pin.textContent)).toEqual(["Here", "There"]);
    expect([...page.querySelectorAll("li")].map((one) => one.textContent)).toEqual(["Here PlannedSoon.", "There Possible later", "Far Possible later"]);
  });

  it("a pin stands where its place is in the picture", () => {
    const { container } = render(<PlaceMap places={places} />);
    const [here, there] = pins(container).map(({ style }) => [style.left, style.top].map(Number.parseFloat));
    // 54.43° and 130.35° east of the west edge, 6.667 units each, on a picture of 1000.
    expect(here![0]).toBeCloseTo(36.29, 1);
    expect(there![0]).toBeCloseTo(86.9, 1);
    expect(there![1]).toBeLessThan(here![1]!);
  });

  it("a place and its pin are marked together", () => {
    const told = vi.fn();
    const { container } = render(<PlaceMap places={places} onPointerOver={told} />);
    expect(marked(container)).toEqual(["here", "here"]);
    fireEvent.pointerOver(line("There"));
    expect(marked(container)).toEqual(["there", "there"]);
    fireEvent.pointerOver(pins(container)[0]!);
    expect(marked(container)).toEqual(["here", "here"]);
    // Between two places, the last mark stays.
    fireEvent.pointerOver(container.querySelector("svg")!);
    expect(marked(container)).toEqual(["here", "here"]);
    expect(told).toHaveBeenCalledTimes(3);
  });

  it("a later place says so in words", () => {
    const { container } = render(<PlaceMap places={places} />);
    expect(line("There").closest("li")?.textContent).toContain("Possible later");
    expect(pins(container).map((pin) => pin.dataset.stage)).toEqual(["planned", "later"]);
    const css = readFileSync("src/beta.css", "utf8");
    expect(css).toMatch(/\.kz-where \[data-stage="later"\]::before \{[^}]*border: 2px dashed/);
  });

  it("the marked pin moves once it is on screen", () => {
    const clock = stubClock();
    const { container } = render(<PlaceMap places={places} />);
    const seen = () => container.querySelector(".kz-where")?.hasAttribute("data-seen");
    clock.look(false);
    expect(seen()).toBe(false);
    clock.look(true);
    expect(seen()).toBe(true);
  });

  it("reduced motion stops the pins", () => {
    const css = readFileSync("src/beta.css", "utf8");
    const calm = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)"));
    for (const what of ["*,", "*::before,", "*::after,"]) {
      expect(calm).toMatch(new RegExp(String.raw`\.kz-where\) ${what.replaceAll("*", String.raw`\*`)}`));
    }
  });

  it("offers nothing to press, and has no accessibility violation", async () => {
    const { container } = render(<StorageExample />);
    expect(container.querySelector("button, a, input, [tabindex], [role]")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });
});
