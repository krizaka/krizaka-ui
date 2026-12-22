import { describe, expect, it } from "vitest";

import { nextIndex } from "./roving";

const both = { axis: "both" } as const;

describe("nextIndex", () => {
  it("steps along the arrows of its axis", () => {
    expect(nextIndex("ArrowDown", 1, 4, { axis: "vertical" })).toBe(2);
    expect(nextIndex("ArrowUp", 1, 4, { axis: "vertical" })).toBe(0);
    expect(nextIndex("ArrowRight", 1, 4, { axis: "horizontal" })).toBe(2);
    expect(nextIndex("ArrowLeft", 1, 4, { axis: "horizontal" })).toBe(0);
    expect(nextIndex("ArrowLeft", 1, 4, both)).toBe(0);
    expect(nextIndex("ArrowUp", 1, 4, both)).toBe(0);
  });

  it("ignores the arrows of the other axis and other keys", () => {
    expect(nextIndex("ArrowRight", 1, 4, { axis: "vertical" })).toBeNull();
    expect(nextIndex("ArrowDown", 1, 4, { axis: "horizontal" })).toBeNull();
    expect(nextIndex("a", 1, 4, both)).toBeNull();
  });

  it("wraps at both ends, or stays at the end without wrap", () => {
    expect(nextIndex("ArrowDown", 3, 4, both)).toBe(0);
    expect(nextIndex("ArrowUp", 0, 4, both)).toBe(3);
    expect(nextIndex("ArrowDown", 3, 4, { ...both, wrap: false })).toBe(3);
    expect(nextIndex("ArrowUp", 0, 4, { ...both, wrap: false })).toBe(0);
    expect(nextIndex("ArrowDown", 1, 4, { ...both, wrap: false })).toBe(2);
  });

  it("goes to the first or last item with Home and End, unless homeEnd is off", () => {
    expect(nextIndex("Home", 2, 4, both)).toBe(0);
    expect(nextIndex("End", 1, 4, both)).toBe(3);
    expect(nextIndex("Home", 2, 4, { ...both, homeEnd: false })).toBeNull();
    expect(nextIndex("End", 2, 4, { ...both, homeEnd: false })).toBeNull();
  });

  it("skips disabled items", () => {
    const isDisabled = (i: number) => i === 1 || i === 3;
    expect(nextIndex("ArrowDown", 0, 5, { ...both, isDisabled })).toBe(2);
    expect(nextIndex("ArrowDown", 2, 5, { ...both, isDisabled })).toBe(4);
    expect(nextIndex("ArrowDown", 4, 5, { ...both, isDisabled })).toBe(0);
    expect(nextIndex("ArrowUp", 2, 5, { ...both, isDisabled })).toBe(0);
    expect(nextIndex("Home", 4, 5, { ...both, isDisabled: (i) => i === 0 })).toBe(1);
    expect(nextIndex("End", 0, 5, { ...both, isDisabled: (i) => i === 4 })).toBe(3);
    expect(nextIndex("ArrowDown", 2, 5, { ...both, wrap: false, isDisabled: (i) => i > 2 })).toBe(2);
  });

  it("starts from the matching end when nothing is active", () => {
    expect(nextIndex("ArrowDown", -1, 4, both)).toBe(0);
    expect(nextIndex("ArrowUp", -1, 4, both)).toBe(3);
  });

  it("answers null when no item can be reached", () => {
    expect(nextIndex("ArrowDown", 0, 0, both)).toBeNull();
    expect(nextIndex("Home", 0, 0, both)).toBeNull();
    expect(nextIndex("ArrowDown", 0, 3, { ...both, isDisabled: () => true })).toBeNull();
    expect(nextIndex("End", 0, 3, { ...both, isDisabled: () => true })).toBeNull();
  });

  it("stays on the only item", () => {
    expect(nextIndex("ArrowDown", 0, 1, both)).toBe(0);
    expect(nextIndex("ArrowUp", 0, 1, both)).toBe(0);
    expect(nextIndex("Home", 0, 1, both)).toBe(0);
    expect(nextIndex("End", 0, 1, both)).toBe(0);
  });
});
