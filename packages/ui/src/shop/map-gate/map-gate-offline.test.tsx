import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { axeViolations } from "../../test/axe";

// The map's file, whose download fails until `online`.
const network = vi.hoisted(() => ({ online: false }));
vi.mock("./gate-map", () => ({
  get default() {
    if (!network.online) {
      throw new TypeError("Failed to fetch dynamically imported module");
    }
    return ({ label }: { label: string }) => <section aria-label={label} tabIndex={0} />;
  },
}));

import { MapGate } from "./index";

const gate = (
  <>
    <h1>The shop</h1>
    <MapGate label="Areas served" areas={[{ name: "Saint-Henri", center: [-73.58, 45.48], radiusMeters: 800 }]} showLabel="Show the map" />
  </>
);

let see: () => void;
beforeEach(() => {
  network.online = false;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(cb: IntersectionObserverCallback) { see = () => act(() => cb([{ isIntersecting: true }] as IntersectionObserverEntry[], this as never)); }
    observe = vi.fn();
    disconnect = vi.fn();
  });
});
afterEach(() => vi.unstubAllGlobals());

describe("the map gate when the map's file cannot be downloaded (krizaka-internal#7386)", () => {
  it("keeps the page and the button, which asks for the file again", async () => {
    const { container } = render(gate);
    const button = screen.getByRole("button", { name: "Show the map" });
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    await vi.waitFor(() => expect(button.getAttribute("aria-expanded")).toBe("false"));
    expect(screen.getByRole("heading", { name: "The shop" })).toBeTruthy();
    expect(await axeViolations(container)).toEqual([]);

    network.online = true;
    fireEvent.click(button);
    const live = await screen.findByRole("region", { name: "Areas served" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(live);
  });

  it("on a wide section, where a scroll is enough to ask for it, the empty frame goes and the button shows", async () => {
    const { container } = render(gate);
    const button = screen.getByRole("button", { name: "Show the map" });
    const frame = container.querySelector("[data-map-frame]")!;
    expect(button.className).toContain("@min-[40rem]:hidden");
    see();
    await vi.waitFor(() => expect(button.className).not.toContain("@min-[40rem]:hidden"));
    expect(frame.parentElement!.className).toBe("hidden");
    expect(screen.getByRole("heading", { name: "The shop" })).toBeTruthy();
  });

  it("says what is on its way while the file loads, never an empty box", () => {
    const { container } = render(gate);
    expect(container.querySelector("[data-map-frame]")!.textContent).toBe("Areas served");
  });
});
