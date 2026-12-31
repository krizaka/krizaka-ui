import { act, cleanup, render, screen } from "@testing-library/react";

import DatesExample from "../../../registry/examples/beta/reading-line/dates";
import RolesExample from "../../../registry/examples/beta/reading-line/roles";
import { axeViolations } from "../../test/axe";
import { type Clock, stubClock } from "../../test/frames";
import { stubMotion } from "../../test/motion";

const ROW = 200;
let clock: Clock;
let scrolled = 0;
beforeEach(() => {
  scrolled = 0;
  const motion = stubMotion();
  clock = stubClock();
  motion.layout((el) => {
    const row = [...document.querySelectorAll("li")].indexOf(el as HTMLLIElement);
    return { x: 0, y: Math.max(0, row) * ROW - scrolled, width: 600, height: ROW };
  });
  Object.defineProperty(HTMLOListElement.prototype, "offsetHeight", { configurable: true, value: 3 * ROW });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(HTMLOListElement.prototype, "offsetHeight");
});
/** Brings `depth` pixels of the block over the reading line, a share of the screen's height. */
function readTo(depth: number, share: number) {
  scrolled = depth - globalThis.innerHeight * share;
  act(() => {
    globalThis.dispatchEvent(new Event("scroll"));
  });
  clock.run(40);
}
const read = () => screen.getAllByRole("listitem").map((row) => row.dataset.read === "now");

describe("the reading line", () => {
  it("the line fills to the row being read", () => {
    render(<DatesExample />);
    readTo(250, 0.6);
    expect(read()).toEqual([true, true, false]);
    expect(screen.getByRole("list").style.getPropertyValue("--kz-read")).toBe("250px");
    readTo(9000, 0.6);
    expect(read()).toEqual([true, true, true]);
    expect(screen.getByRole("list").style.getPropertyValue("--kz-read")).toBe("600px");
  });

  it("one role is read at a time, and the line turns at the one who refuses", () => {
    render(<RolesExample />);
    readTo(250, 0.55);
    expect(read()).toEqual([false, true, false]);
    expect(screen.getByRole("list").hasAttribute("data-refused")).toBe(false);
    readTo(500, 0.55);
    expect(read()).toEqual([false, false, true]);
    expect(screen.getByRole("list").hasAttribute("data-refused")).toBe(true);
  });

  it("asks for one frame at a time, and none at rest", () => {
    render(<DatesExample />);
    clock.run(40);
    expect(clock.waiting()).toBe(0);
    globalThis.dispatchEvent(new Event("scroll"));
    globalThis.dispatchEvent(new Event("scroll"));
    expect(clock.waiting()).toBe(1);
    cleanup();
    expect(clock.waiting()).toBe(0);
  });

  it("has no accessibility violation", async () => {
    expect(await axeViolations(render(<RolesExample />).container)).toEqual([]);
    cleanup();
    expect(await axeViolations(render(<DatesExample />).container)).toEqual([]);
  });
});
