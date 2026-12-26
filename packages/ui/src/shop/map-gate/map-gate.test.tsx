import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { axeViolations } from "../../test/axe";

// The live map needs WebGL; the gate's job is the box around it. The factory runs when a file asks for the map: the spy says when.
const imported = vi.hoisted(() => vi.fn());
vi.mock("@krizaka/ui/map", () => {
  imported();
  return {
    Map: ({ label, className }: { label: string; className?: string }) => <section aria-label={label} tabIndex={0} data-testid="live" className={className} />,
    StaticMap: () => <div data-testid="still" />,
    RadiusCircle: () => null,
    useMap: () => ({}),
  };
});

import { MapGate } from "./index";

const props = { label: "Areas served", places: [{ position: [-73.58, 45.48] as [number, number], label: "Salon" }], showLabel: "Show the map" };

let see: () => void;
beforeEach(() => {
  see = () => undefined;
  // The frame is seen when the section is wide enough to show it and it nears the screen: on a phone it is `display: none`, never seen.
  vi.stubGlobal("IntersectionObserver", class {
    constructor(cb: IntersectionObserverCallback) { see = () => act(() => cb([{ isIntersecting: true }] as IntersectionObserverEntry[], this as never)); }
    observe = vi.fn();
    disconnect = vi.fn();
  });
});
afterEach(() => vi.unstubAllGlobals());

describe("the map gate", () => {
  // First on purpose: a module is imported once per file, so the spy is only silent before any map was drawn.
  it("asks for no map file on a phone until its one button is pressed, then the map opens under it and takes the focus by its name (krizaka-internal#7387)", async () => {
    const { container } = render(<MapGate {...props} />);
    const button = screen.getByRole("button", { name: "Show the map" });
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(imported).not.toHaveBeenCalled();
    expect(screen.queryByTestId("live")).toBeNull();

    fireEvent.click(button);
    const live = await screen.findByRole("region", { name: "Areas served" });
    expect(imported).toHaveBeenCalledTimes(1);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(button.compareDocumentPosition(live) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.activeElement).toBe(live);
    expect(await axeViolations(container)).toEqual([]);

    // It closes again, and opening it once more gives the focus back to the map.
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button);
    expect(document.activeElement).toBe(live);
  });

  it("gives the map its focus in the step that draws it: no moment, however slow the machine, when the map is there and the focus is not (krizaka-internal#8471)", async () => {
    const { container } = render(<MapGate {...props} />);
    const focused: (Element | null)[] = [];
    // Called right after the page changes, before anything React has put off to a later task.
    const watch = new MutationObserver(() => {
      if (screen.queryByTestId("live")) {
        focused.push(document.activeElement);
      }
    });
    watch.observe(container, { childList: true, subtree: true });
    fireEvent.click(screen.getByRole("button", { name: "Show the map" }));
    const live = await screen.findByTestId("live");
    watch.disconnect();
    expect(focused[0]).toBe(live);
  });

  it("keeps the map it opened, and its focus, when the frame it opened is then seen: the map is asked for once", async () => {
    render(<MapGate {...props} />);
    fireEvent.click(screen.getByRole("button", { name: "Show the map" }));
    see();
    const live = await screen.findByTestId("live");
    see();
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
    expect(screen.getByTestId("live")).toBe(live);
    expect(document.activeElement).toBe(live);
  });

  it("draws the live map when its frame is seen, without taking the focus: a wide section shows it, a phone hides the frame", async () => {
    render(<MapGate {...props} />);
    expect(screen.queryByTestId("live")).toBeNull();
    see();
    const live = await screen.findByTestId("live");
    expect(document.activeElement).toBe(document.body);
    const frame = live.closest("[data-map-frame]")!.parentElement!;
    expect(frame.className.split(" ")).toEqual(expect.arrayContaining(["hidden", "data-[open]:block", "@min-[40rem]:block"]));
  });

  it("fills its frame: the live map is `absolute inset-0` inside, so without a height of its own it draws as an empty 0 px box (folioviv#488)", async () => {
    render(<MapGate {...props} />);
    see();
    const live = await screen.findByTestId("live");
    expect(live.className).toContain("h-full");
    expect(live.className).toContain("w-full");
  });

  it("lets the host's own class on the map win", async () => {
    render(<MapGate {...props} map={{ className: "h-40" }} />);
    see();
    expect((await screen.findByTestId("live")).className).toBe("h-40");
  });

  it("renders nothing with no area and no place, even with a centre (krizaka-internal#8240)", () => {
    expect(render(<MapGate {...props} places={[]} center={[-73.58, 45.48]} />).container.innerHTML).toBe("");
    expect(render(<MapGate {...props} places={undefined} areas={[]} />).container.innerHTML).toBe("");
  });
});
