import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";

import { axeViolations } from "../../test/axe";
import { useZoomLevel, ZoomPane, type ZoomPaneHandle, type ZoomView } from "./index";

const BOX = { width: 400, height: 200 };
const CONTENT = { width: 800, height: 800 };
const START: ZoomView = { x: 0, y: 0, zoom: 1 };

let reduced = false;
beforeEach(() => {
  reduced = false;
  const size = (side: "width" | "height") =>
    function (this: HTMLElement) {
      return this.dataset.slot === "layer" ? CONTENT[side] : BOX[side];
    };
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(size("width"));
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(size("height"));
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduced && query.includes("reduce"), addEventListener: () => {}, removeEventListener: () => {} }));
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const layer = () => document.querySelector<HTMLElement>('[data-slot="layer"]')!;
const pane = () => screen.getByRole("region", { name: "Plan" });
/** The transform read back as a view. */
function shown(): ZoomView {
  const [x, y, zoom] = [...layer().style.transform.matchAll(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g)].map(Number);
  return { x: x!, y: y!, zoom: zoom! };
}
const open = (props: Partial<React.ComponentProps<typeof ZoomPane>> = {}) => render(<ZoomPane label="Plan" defaultValue={START} {...props}><p>Drawing</p></ZoomPane>);
/** happy-dom's WheelEvent has no pointer position: it is set by hand. */
function wheel(deltaY: number, clientX = 0, clientY = 0): Event {
  const event = createEvent.wheel(pane(), { deltaY });
  Object.defineProperties(event, { clientX: { value: clientX }, clientY: { value: clientY } });
  fireEvent(pane(), event);
  return event;
}
const at = (x: number, y: number, pointerId = 1) => ({ clientX: x, clientY: y, pointerId, button: 0, buttons: 1 });

describe("ZoomPane", () => {
  it("opens on the whole content when no view is asked for", () => {
    open({ defaultValue: undefined });
    const { zoom, x } = shown();
    expect(CONTENT.height * zoom).toBeLessThan(BOX.height);
    expect(x).toBeCloseTo((BOX.width - CONTENT.width * zoom) / 2);
  });

  it("zooms with the wheel at the pointer, between min and max, and keeps the page still", () => {
    open({ min: 0.5, max: 2 });
    expect(wheel(-200, 100, 50).defaultPrevented).toBe(true);
    const { x, y, zoom } = shown();
    expect(zoom).toBeGreaterThan(1);
    expect((100 - x) / zoom).toBeCloseTo(100); // the point of the content under the pointer has not moved
    expect((50 - y) / zoom).toBeCloseTo(50);
    wheel(-90_000);
    expect(shown().zoom).toBe(2);
    wheel(90_000);
    expect(shown().zoom).toBe(0.5);
  });

  it("moves with a drag, and the click that ends it opens nothing", () => {
    const opened = vi.fn();
    render(<ZoomPane label="Plan" defaultValue={START}><button type="button" onClick={opened}>Part</button></ZoomPane>);
    const part = screen.getByRole("button", { name: "Part" });
    fireEvent.pointerDown(part, at(100, 100));
    fireEvent.pointerMove(part, at(70, 80));
    fireEvent.pointerUp(part, at(70, 80));
    fireEvent.click(part, { detail: 1 });
    expect(shown()).toEqual({ x: -30, y: -20, zoom: 1 });
    expect(opened).not.toHaveBeenCalled();
    fireEvent.click(part, { detail: 0 }); // Enter on it, after a touch drag that ended without a click
    expect(opened).toHaveBeenCalledOnce();
    opened.mockClear();
    fireEvent.pointerDown(part, at(70, 80));
    fireEvent.pointerMove(part, at(71, 80)); // a hand that trembles is not a drag
    fireEvent.pointerUp(part, at(71, 80));
    fireEvent.click(part);
    expect(opened).toHaveBeenCalledOnce();
  });

  it("follows a drag that starts on a link, and lets go of a button released outside", () => {
    render(<ZoomPane label="Plan" defaultValue={START}><a href="#part">Part</a></ZoomPane>);
    const part = screen.getByRole("link", { name: "Part" });
    fireEvent.pointerDown(part, at(100, 100));
    expect(fireEvent.dragStart(part)).toBe(false); // the browser's own drag of the link does not start
    fireEvent.pointerMove(part, at(70, 80));
    expect(pane().dataset.held).toBe("true");
    fireEvent.pointerMove(pane(), { ...at(300, 80), buttons: 0 });
    fireEvent.pointerMove(pane(), at(200, 80));
    expect(shown()).toEqual({ x: -30, y: -20, zoom: 1 });
    expect(pane().dataset.held).toBe("false");
  });

  it("stays still under a press on a link cut by its edge: only a focus with no press moves it", async () => {
    render(<ZoomPane label="Plan" defaultValue={START}><a href="#cut">Cut</a></ZoomPane>);
    const cut = screen.getByRole("link", { name: "Cut" });
    vi.spyOn(pane(), "getBoundingClientRect").mockReturnValue({ left: 0, top: 0 } as DOMRect);
    vi.spyOn(cut, "getBoundingClientRect").mockReturnValue({ left: -90, right: 60, top: 20, bottom: 40 } as DOMRect);
    fireEvent.mouseDown(cut);
    pane().scrollLeft = 5;
    fireEvent.focus(cut);
    expect([pane().scrollLeft, shown()]).toEqual([0, START]);
    await new Promise((done) => setTimeout(done));
    fireEvent.focus(cut);
    expect(shown().x).toBe(90);
  });

  it("brings what takes the focus into view by moving the view, never by a scroll of its box", () => {
    render(<ZoomPane label="Plan" defaultValue={START}><a href="#far">Far</a></ZoomPane>);
    const far = screen.getByRole("link", { name: "Far" });
    vi.spyOn(pane(), "getBoundingClientRect").mockReturnValue({ left: 10, top: 10 } as DOMRect);
    const place = vi.spyOn(far, "getBoundingClientRect").mockReturnValue({ left: 610, right: 660, top: 20, bottom: 40 } as DOMRect);
    fireEvent.focus(far);
    expect(shown()).toEqual({ x: -250, y: 0, zoom: 1 });
    // The browser had scrolled the box by 300 to show it: the box is back at 0, the view has moved instead.
    pane().scrollLeft = 300;
    place.mockReturnValue({ left: 60, right: 110, top: 20, bottom: 40 } as DOMRect);
    fireEvent.focus(far);
    expect([pane().scrollLeft, shown().x]).toEqual([0, -550]);
    pane().scrollTop = 40; // a word found in the page
    fireEvent.scroll(pane());
    expect([pane().scrollTop, shown().y]).toEqual([0, -40]);
  });

  it("lets the page scroll at its limit, and never takes a view that is no number", () => {
    const handle = React.createRef<ZoomPaneHandle>();
    open({ min: 0, max: 1, ref: handle });
    expect(wheel(-10).defaultPrevented).toBe(false);
    act(() => handle.current!.focusOn({ x: Number.NaN, y: 0, width: 1, height: 1 }));
    expect(shown()).toEqual(START);
    wheel(900_000);
    expect(shown().zoom).toBeGreaterThan(0);
    const out = screen.getByRole("button", { name: "Zoom out" });
    expect([out.getAttribute("aria-disabled"), out.hasAttribute("disabled")]).toEqual(["true", false]); // it keeps the focus
  });

  it("zooms between two fingers", () => {
    open();
    fireEvent.pointerDown(pane(), at(150, 100, 1));
    fireEvent.pointerDown(pane(), at(250, 100, 2));
    fireEvent.pointerMove(pane(), at(350, 100, 2));
    const { zoom, x } = shown();
    expect(zoom).toBeCloseTo(2);
    expect((250 - x) / zoom).toBeCloseTo(200); // what was between the fingers still is
  });

  it("answers + - 0 F and the arrows when it has the focus, and leaves the keys of what it holds", () => {
    render(<ZoomPane label="Plan" defaultValue={START}><input aria-label="Name" /></ZoomPane>);
    fireEvent.keyDown(pane(), { key: "+" });
    expect(shown().zoom).toBe(1.25);
    fireEvent.keyDown(pane(), { key: "-" });
    expect(shown().zoom).toBe(1);
    fireEvent.keyDown(pane(), { key: "ArrowRight" });
    fireEvent.keyDown(pane(), { key: "ArrowDown" });
    expect(shown()).toEqual({ x: -64, y: -64, zoom: 1 });
    fireEvent.keyDown(pane(), { key: "f" });
    expect(shown().zoom).toBeLessThan(0.25);
    fireEvent.keyDown(pane(), { key: "0" });
    expect(shown().zoom).toBe(1);
    const before = shown();
    fireEvent.keyDown(screen.getByLabelText("Name"), { key: "+" });
    fireEvent.keyDown(pane(), { key: "+", metaKey: true });
    expect(shown()).toEqual(before);
  });

  it("names its controls, says the level, and has no axe violation", async () => {
    const { container } = open({ minimap: true });
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status").textContent).toBe("125%");
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(screen.getByRole("button", { name: "Actual size" }));
    expect(shown().zoom).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Show all" }));
    expect(shown().zoom).toBeLessThan(1);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("centres on a rectangle at the zoom that shows it whole", () => {
    const pane = React.createRef<ZoomPaneHandle>();
    open({ ref: pane });
    act(() => pane.current!.focusOn({ x: 300, y: 300, width: 100, height: 100 }));
    const { x, y, zoom } = shown();
    expect(x + 350 * zoom).toBeCloseTo(BOX.width / 2);
    expect(y + 350 * zoom).toBeCloseTo(BOX.height / 2);
    expect(100 * zoom).toBeLessThanOrEqual(BOX.height);
    act(() => pane.current!.fit());
    expect(CONTENT.height * shown().zoom).toBeLessThanOrEqual(BOX.height);
  });

  it("frames the part in view on the minimap, and a drag there moves the view", () => {
    open({ minimap: <span>Outline</span> });
    const frame = document.querySelector<HTMLElement>('[data-slot="minimap-view"]')!;
    const plan = document.querySelector<HTMLElement>('[data-slot="minimap"]')!;
    expect(plan.textContent).toBe("Outline");
    expect([frame.style.left, frame.style.width, frame.style.height]).toEqual(["0.00%", "50.00%", "25.00%"]);
    vi.spyOn(plan, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 80, height: 80 } as DOMRect);
    fireEvent.pointerDown(plan, at(40, 40));
    expect(shown()).toEqual({ x: -200, y: -300, zoom: 1 });
    fireEvent.pointerMove(plan, at(50, 40));
    expect(shown().x).toBe(-300);
    fireEvent.pointerMove(plan, { ...at(60, 40), buttons: 0 });
    expect(shown().x).toBe(-300);
  });

  it("glides on a button with the motion tokens, follows a hand at once, and is instant under reduced motion", () => {
    const { unmount } = open();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(layer().className).toContain("--kz-motion-duration-base");
    wheel(-10);
    expect(layer().className).not.toContain("transition");
    unmount();
    reduced = true;
    open();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(layer().className).not.toContain("transition");
    expect(screen.getByRole("status").textContent).toBe("125%");
  });

  it("tells its content the zoom without rendering the rest again, and can be controlled", () => {
    const drawn = vi.fn();
    const Rest = () => (drawn(), (<i>rest</i>));
    const Detail = () => <b>{useZoomLevel() >= 1.2 ? "near" : "far"}</b>;
    const moved = vi.fn();
    const { rerender } = render(<ZoomPane label="Plan" defaultValue={START} onChange={moved}><Rest /><Detail /></ZoomPane>);
    fireEvent.keyDown(pane(), { key: "+" });
    expect(screen.getByText("near")).toBeTruthy();
    expect(drawn).toHaveBeenCalledOnce();
    expect(moved).toHaveBeenLastCalledWith(expect.objectContaining({ zoom: 1.25 }));
    rerender(<ZoomPane label="Plan" value={{ x: 5, y: 6, zoom: 3 }}><Rest /></ZoomPane>);
    expect(shown()).toEqual({ x: 5, y: 6, zoom: 3 });
  });
});
