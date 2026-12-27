import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { act, render, waitFor } from "@testing-library/react";

import { Flock } from "./flock";
import { Map, Route } from "./map";
import { isOnScreen } from "./media";
import { MediaGallery } from "./media-gallery";
import { MediaCarousel } from "./media-gallery/carousel-index";
import { PausableLoop } from "./media-gallery/loop-index";
import { DepthField } from "./motion-tier";
import { NumberTicker } from "./number-ticker";
import { StepShowcase } from "./step-showcase";
import { StickyAction } from "./sticky-action";
import { TerminalReplay } from "./terminal-replay";
import { Toc } from "./toc";

// krizaka-internal#8539: an observer may give several entries of one element in one call, oldest first. A component that
// read the first one stayed stopped while the reader looked at it (a film of Kridoc's home, 3 times out of 80).
type Sight = { on: boolean; target?: Element | null; time?: number; top?: number };
let observers: IntersectionObserverCallback[] = [];
const batch = async (...sights: Sight[]) => {
  const entries = sights.map(({ on, target, time = 0, top = 0 }) => ({ isIntersecting: on, target, time, boundingClientRect: { top } }));
  act(() => {
    for (const notify of observers) {
      notify(entries as unknown as IntersectionObserverEntry[], {} as IntersectionObserver);
    }
  });
  await act(() => new Promise((settled) => setTimeout(settled, 5))); // what starts on the next tick (a greeting) has started
};
const OFF = { on: false };
const ON = { on: true };

// The map's engine: happy-dom has no WebGL.
const drawn: Record<string, { data: unknown; setData: (d: unknown) => void }> = {};
class FakeMap {
  on(event: string, handler: () => void) {
    if (event === "load") {
      setTimeout(handler, 0);
    }
  }
  addSource(id: string, { data }: { data: unknown }) {
    drawn[id] = { data, setData: (next) => void (drawn[id]!.data = next) };
  }
  getSource = (id: string) => drawn[id];
  getContainer = () => document.body;
  getCanvas = () => document.createElement("canvas");
  getStyle = () => ({ layers: [] });
  getCenter = () => ({ lng: 0, lat: 0 });
  getZoom = () => 12;
  off() {}
  remove() {}
  addLayer() {}
  removeLayer() {}
  removeSource() {}
  jumpTo() {}
}
vi.mock("maplibre-gl", () => ({ default: { Map: FakeMap, Marker: class {}, addProtocol() {}, getVersion: () => "6", setWorkerUrl() {} } }));
vi.mock("pmtiles", () => ({ Protocol: class { tile = () => undefined; } }));

let frames: FrameRequestCallback[] = [];
beforeEach(() => {
  observers = [];
  frames = [];
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private readonly notify: IntersectionObserverCallback) {
      observers.push(notify);
    }
    observe() {}
    unobserve() {}
    disconnect() {
      observers = observers.filter((notify) => notify !== this.notify);
    }
  });
  vi.stubGlobal("matchMedia", (media: string) => ({ matches: false, media, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("requestAnimationFrame", (frame: FrameRequestCallback) => frames.push(frame));
  vi.stubGlobal("cancelAnimationFrame", () => undefined);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as never);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const STEPS = [{ id: "a", title: "A", description: "One.", poster: "/a.webp", alt: "A", video: { webm: "/a.webm" } }];
const REPLAY = { label: "Session", playLabel: "Play", pauseLabel: "Pause", replayLabel: "Replay" };

/** Each component that follows what is on screen, and how its page shows that it reads « on ». */
const FOLLOWERS: readonly { name: string; ui: React.ReactElement; reads: (container: HTMLElement) => boolean; ready?: () => void }[] = [
  // A figure climbs from 0 the first time it is seen, unless it was there at once.
  { name: "the number", ui: <NumberTicker value={1200} locale="en" />, reads: (c) => c.querySelector(".kz-count-ghost + *")!.textContent === "0" },
  { name: "the terminal replay", ui: <TerminalReplay steps={[{ command: "ls", output: ["a"] }]} {...REPLAY} />, reads: (c) => c.querySelector("figure")?.dataset.state === "playing" },
  { name: "the motion tier", ui: <DepthField>layers</DepthField>, reads: (c) => c.querySelector(".kz-depth")!.hasAttribute("data-live") },
  { name: "the step showcase", ui: <StepShowcase label="Tour" device="phone" steps={STEPS} />, reads: (c) => c.querySelector("video") !== null },
  { name: "the gallery", ui: <MediaGallery label="Photos" items={[{ id: "a", src: "/a.jpg", alt: "A", video: { webm: "/a.webm" } }]} />, reads: (c) => c.querySelector("video") !== null },
  { name: "the flock", ui: <Flock birds={[{ bird: "owl", x: 50, y: 90, size: 20 }]} greet />, reads: (c) => c.querySelector("[data-poked]") !== null },
  { name: "the page's one action", ui: <><i id="own" /><StickyAction hideWhileVisible="#own">Book</StickyAction></>, reads: (c) => c.querySelector("[data-hidden]") !== null },
  {
    name: "the map",
    ui: <Map label="Trip" center={[-73.58, 45.51]}><Route path={[[-73.6, 45.5], [-73.56, 45.51]]} label="The trip" /></Map>,
    ready: () => expect(Object.keys(drawn)).toHaveLength(1),
    reads: () => frames.length > 0,
  },
];

describe("what is on screen now", () => {
  it("is the last entry of the call, and nothing when the call is empty", () => {
    const entries = (...on: boolean[]) => on.map((isIntersecting) => ({ isIntersecting }) as IntersectionObserverEntry);
    expect(isOnScreen(entries(false, true))).toBe(true);
    expect(isOnScreen(entries(true, false))).toBe(false);
    expect(isOnScreen([])).toBe(false);
  });

  it("follows the last entry of a batch", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    render(<PausableLoop sources={{ mp4: "/a.mp4" }} poster="/a.jpg" />);
    play.mockClear();
    await batch(OFF, ON);
    expect(play).toHaveBeenCalled();
  });

  // The theme changes while the film runs: its files change, so the browser gets a new <video>, which nobody had told to play.
  it("a film whose files change while it runs goes on, in the new take", async () => {
    const films: readonly { name: string; ui: (file: string) => React.ReactElement }[] = [
      { name: "the loop", ui: (file) => <PausableLoop sources={{ webm: file }} poster="/a.jpg" /> },
      { name: "the carousel", ui: (file) => <MediaCarousel label="Work" autoplay slides={[{ id: "a", src: "/a.jpg", alt: "A", video: { webm: file }, duration: 8 }]} /> },
      { name: "the step showcase", ui: (file) => <StepShowcase label="Tour" device="phone" steps={[{ ...STEPS[0]!, video: { webm: file } }]} /> },
    ];
    for (const { name, ui } of films) {
      observers = [];
      const played: HTMLMediaElement[] = [];
      vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
        played.push(this);
        return Promise.resolve();
      });
      const { container, rerender, unmount } = render(ui("/dark.webm"));
      await batch(ON);
      const dark = container.querySelector("video");
      expect(played.at(-1), `${name}, dark`).toBe(dark);
      rerender(ui("/light.webm"));
      const light = container.querySelector("video");
      expect(light, name).not.toBe(dark);
      expect(played.at(-1) === light, `${name}: the light take plays`).toBe(true);
      unmount();
    }
  });

  it("every component reads the last entry", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    for (const { name, ui, reads, ready } of FOLLOWERS) {
      observers = [];
      frames = [];
      const { container, unmount } = render(ui);
      await waitFor(() => {
        expect(observers.length, name).toBeGreaterThan(0);
        ready?.();
      });
      frames = [];
      await batch(ON, OFF);
      expect(reads(container), `${name}: on, then off`).toBe(false);
      await batch(OFF, ON);
      expect(reads(container), `${name}: off, then on`).toBe(true);
      unmount();
    }
  });

  it("the table of contents marks the section seen last, not one that left in the same call", async () => {
    const { container } = render(
      <>
        <h2 id="one">One</h2>
        <h2 id="two">Two</h2>
        <h2 id="three">Three</h2>
        <Toc label="On this page" items={["one", "two", "three"].map((id) => ({ id, label: id }))} />
      </>,
    );
    const [one, two, three] = container.querySelectorAll("h2");
    const current = () => container.querySelector("[aria-current]")?.textContent;
    await batch({ on: true, target: two, time: 1, top: 100 }, { on: false, target: two, time: 2, top: 20 }, { on: true, target: three, time: 2, top: 150 });
    expect(current()).toBe("three");
    await batch({ on: true, target: two, time: 3, top: 180 }, { on: true, target: one, time: 3, top: 120 }); // seen together: the top one
    expect(current()).toBe("one");
  });
});

describe("the readings of an observer", () => {
  /** A callback that takes one entry of the list: `([entry]) => …`, `entries[0]`. */
  const FIRST_ONLY = /new IntersectionObserver\(\s*\(\s*\[|\bentries\[0\]/;
  /** `some` asks « was it ever seen »: right for what starts once, wrong for what follows the screen. */
  const EVER_SEEN = ["document-viewer/document-viewer.tsx", "shop/map-gate/map-gate.tsx", "wall/polaroid.tsx", "wall/shop-sign.tsx"];
  const sources = readdirSync(import.meta.dirname, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes(".test."))
    .map((file) => ({ file, code: readFileSync(join(import.meta.dirname, file), "utf8") }))
    .filter(({ code }) => code.includes("new IntersectionObserver("));

  it("no observer reads only its first entry", () => {
    expect("new IntersectionObserver(([entry]) => setOn(entry.isIntersecting))").toMatch(FIRST_ONLY);
    expect(sources.length).toBeGreaterThan(8);
    expect(sources.filter(({ code }) => FIRST_ONLY.test(code)).map(({ file }) => file)).toEqual([]);
  });

  it("only what starts once asks « was it ever seen »", () => {
    const asks = sources.filter(({ code }) => /\.some\(\(\w+\) => \w+\.isIntersecting\)/.test(code)).map(({ file }) => file);
    expect(asks.sort((a, b) => a.localeCompare(b))).toEqual(EVER_SEEN);
  });
});
