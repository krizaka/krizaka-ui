import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { distanceMeters } from "../../map/geo";
import { mapStyle } from "../../map/style";
import { axeViolations } from "../../test/axe";

// The engine: a MapLibre stand-in that records what the areas ask of it, as in map.test.tsx (happy-dom has no WebGL).
type Bounds = [[number, number], [number, number]];
const asked = vi.hoisted(() => ({ style: undefined as unknown, layers: [] as { type: string; paint: Record<string, unknown> }[], bounds: [] as unknown[], names: [] as string[], points: [] as unknown[] }));
vi.mock("maplibre-gl", () => {
  class FakeMap {
    sources: Record<string, object> = {};
    constructor(options: { style: unknown }) { asked.style = options.style; }
    on(event: string, handler: () => void) {
      if (event === "load") {
        setTimeout(handler, 0);
      }
    }
    getCanvas() { return document.createElement("canvas"); }
    getSource(id: string) { return this.sources[id]; }
    getStyle() { return { layers: [] }; }
    addSource(id: string, source: object) { this.sources[id] = source; }
    addLayer(layer: never) { asked.layers.push(layer); }
    fitBounds(bounds: unknown, options: object) {
      // As MapLibre does: an option given as `undefined` replaces its default, and the view becomes (NaN, NaN).
      if (Object.values(options).includes(undefined)) {
        throw new Error("Invalid LngLat object: (NaN, NaN)");
      }
      asked.bounds.push(bounds);
    }
    getLayer() { return undefined; }
    isStyleLoaded() { return true; }
    off() {}
    once() {}
    remove() {}
    removeLayer() {}
    removeSource() {}
    setStyle() {}
  }
  class FakeMarker {
    constructor(options: { element: HTMLElement }) { asked.names.push(options.element.textContent!); }
    setLngLat(at: unknown) { asked.points.push(at); return this; }
    addTo() { return this; }
    remove() {}
  }
  return { default: { Map: FakeMap, Marker: FakeMarker, addProtocol: () => undefined, getVersion: () => "6", setWorkerUrl: () => undefined } };
});
vi.mock("pmtiles", () => ({ Protocol: class { tile = () => undefined; } }));

import GateMap from "./gate-map";

const areas = [
  { name: "Saint-Henri", center: [-73.5866, 45.4772], radiusMeters: 900 },
  { name: "Griffintown", center: [-73.5618, 45.4908], radiusMeters: 600 },
  { name: "Pointe-Saint-Charles", center: [-73.5663, 45.4788], radiusMeters: 1000 },
] as const satisfies readonly { name: string; center: readonly [number, number]; radiusMeters: number }[];

beforeEach(() => {
  Object.assign(asked, { style: undefined, layers: [], bounds: [], names: [], points: [] });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as never);
});

describe("the areas on the gate's map (krizaka-internal#8240)", () => {
  it("asks for the style in the page's language", async () => {
    render(<GateMap label="Carte" center={[-73.58, 45.48]} areas={areas} language="fr" />);
    await waitFor(() => expect(asked.style).toBeTruthy());
    expect(asked.style).toEqual(mapStyle({ scheme: "dark", lang: "fr" }));
    expect(asked.style).not.toEqual(mapStyle({ scheme: "dark", lang: "en" }));
  });

  it("fills three areas, writes their names, and fits the view to them with a margin of at most 25 %", async () => {
    render(<GateMap label="Map" center={[-73.58, 45.48]} areas={areas} language="en" />);
    await waitFor(() => expect(asked.layers.filter((l) => l.type === "fill")).toHaveLength(3));
    expect(asked.layers.filter((l) => l.type === "line")).toHaveLength(3);
    expect(asked.names).toEqual(areas.map((a) => a.name));
    const [[west, south], [east, north]] = asked.bounds[0] as Bounds;
    // The furthest edge of the areas on each side, in metres from the fitted bounds: inside, and never far.
    const lat = 45.48;
    const width = distanceMeters([west, lat], [east, lat]);
    const height = distanceMeters([west, south], [west, north]);
    const spare = {
      west: Math.min(...areas.map((a) => distanceMeters([west, a.center[1]], a.center) - a.radiusMeters)),
      east: Math.min(...areas.map((a) => distanceMeters([east, a.center[1]], a.center) - a.radiusMeters)),
      south: Math.min(...areas.map((a) => distanceMeters([a.center[0], south], a.center) - a.radiusMeters)),
      north: Math.min(...areas.map((a) => distanceMeters([a.center[0], north], a.center) - a.radiusMeters)),
    };
    for (const side of Object.values(spare)) {
      expect(side).toBeGreaterThan(0);
    }
    expect((spare.west + spare.east) / width).toBeLessThanOrEqual(0.25);
    expect((spare.south + spare.north) / height).toBeLessThanOrEqual(0.25);
  });

  it("gives the live map the places of its preview: each on the map, and in the list a screen reader hears", async () => {
    const places = areas.map(({ name, center }) => ({ position: center, label: name }));
    const { rerender } = render(<GateMap label="Où nous trouver" center={[-73.58, 45.48]} places={places} language="fr" />);
    await waitFor(() => expect(asked.points).toEqual(places.map((place) => place.position)));
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(places.map((place) => place.label));
    // All in view, however close the host's zoom is.
    expect(asked.bounds).toEqual([[[-73.5866, 45.4772], [-73.5618, 45.4908]]]);
    // Read in place of the map, the list has the words of the page, not the map's English; the app may give its own.
    const heading = () => screen.getByRole("list").previousElementSibling!.textContent;
    expect(heading()).toBe("Où nous trouver");
    rerender(<GateMap label="Où nous trouver" center={[-73.58, 45.48]} places={places} language="fr" map={{ labels: { places: "Trois adresses" }, children: <p>The host's own layer</p> }} />);
    expect(screen.getByText("The host's own layer")).toBeTruthy();
    expect(heading()).toBe("Trois adresses");
  });

  it("has one name, which lists the areas", async () => {
    const { container } = render(<GateMap label="Map of the areas served" center={[-73.58, 45.48]} areas={areas} language="en" />);
    expect(screen.getAllByRole("region")).toHaveLength(1);
    expect(screen.getByRole("region", { name: "Map of the areas served (Saint-Henri, Griffintown, Pointe-Saint-Charles)" })).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("draws the same areas without an engine (no WebGL, offline): never an empty box", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<GateMap label="Map" center={[-73.58, 45.48]} areas={areas} language="en" />);
    expect(container.querySelectorAll("svg path")).toHaveLength(3);
    expect([...container.querySelector("svg")!.parentElement!.querySelectorAll("span")].map((t) => t.textContent)).toEqual(areas.map((a) => a.name));
  });

  it("holds every place without an engine too, in the lowest frame as in the highest", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const places = areas.map(({ name, center }) => ({ position: center, label: name }));
    const still = (at: typeof places) => {
      const { container, unmount } = render(<GateMap label="Map" center={[-73.58, 45.48]} places={at} language="en" />);
      const dots = [...container.querySelectorAll("svg circle[r='7']")].map((dot) => [Number(dot.getAttribute("cx")), Number(dot.getAttribute("cy"))] as const);
      unmount();
      return dots;
    };
    const dots = still(places);
    expect(dots).toHaveLength(3);
    // The still is 640 × 400, cut to its middle 240 when the frame is wide and low (240 px high at most).
    for (const [x, y] of dots) {
      expect(x).toBeGreaterThanOrEqual(12);
      expect(x).toBeLessThanOrEqual(628);
      expect(y).toBeGreaterThanOrEqual(92);
      expect(y).toBeLessThanOrEqual(308);
    }
    // A single place keeps the host's centre.
    expect(still([{ position: [-73.58, 45.48], label: "Here" }] as never)).toEqual([[320, 200]]);
  });
});
