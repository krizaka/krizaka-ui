// What a person has seen stays on the page: the reveal of MotionObserver, read through the opacity motion.css gives.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { MotionObserver } from "./MotionObserver";

const css = readFileSync(join(import.meta.dirname, "..", "motion.css"), "utf8");
/** Where the page draws a block, in pixels from the top of the screen: below it, unless a test says otherwise. */
let topOf: (el: Element) => number;
/** The reveal's own rules, so that reduced motion is shown by the observer and not by the media query below them. */
const rules = css.slice(css.indexOf("[data-reveal] {"), css.indexOf("/* A word that rolls in"));

/** What the page's observers watch: `scrollTo` brings an element into view. */
let watched: Map<Element, IntersectionObserverCallback>;
/** What each observer of the page asks for: when an element counts as seen. */
let options: (IntersectionObserverInit | undefined)[];
const scrollTo = (el: Element) => act(() => watched.get(el)?.([{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));

const preferReducedMotion = (reduce: boolean) => vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduce && query.includes("reduce") }) as MediaQueryList);
const opacityOf = (el: Element) => getComputedStyle(el).opacity || "1"; // jsdom gives no value when no rule does

beforeEach(() => {
  watched = new Map();
  options = [];
  topOf = () => window.innerHeight + 200;
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function at(this: Element) {
    return { top: topOf(this) } as DOMRect;
  });
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(
        private readonly seen: IntersectionObserverCallback,
        asked?: IntersectionObserverInit,
      ) {
        options.push(asked);
      }
      observe(el: Element) {
        watched.set(el, this.seen);
      }
      unobserve(el: Element) {
        watched.delete(el);
      }
      disconnect() {}
    },
  );
  const style = document.createElement("style");
  style.textContent = rules;
  document.head.append(style);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.location.hash = "";
  document.head.replaceChildren();
});

const Page = ({ className }: Readonly<{ className: string }>) => (
  <>
    <p data-reveal="" className={className}>
      First result
    </p>
    <MotionObserver pauseOffscreen={false} />
  </>
);

it("keeps a revealed element visible when React writes its classes again", () => {
  preferReducedMotion(false);
  const { rerender } = render(<Page className="card new" />);
  const card = screen.getByText("First result");
  expect(opacityOf(card)).toBe("0");
  scrollTo(card);
  expect(opacityOf(card)).toBe("1");
  rerender(<Page className="card old" />);
  expect(card.className).toBe("card old");
  expect(opacityOf(card)).toBe("1");
});

it("shows everything at once under reduced motion, and still after React writes the classes again", () => {
  preferReducedMotion(true);
  const { rerender } = render(<Page className="card new" />);
  const card = screen.getByText("First result");
  expect(opacityOf(card)).toBe("1");
  rerender(<Page className="card old" />);
  expect(opacityOf(card)).toBe("1");
});

it.each([false, true])("also sets the class `kz-in`, which a page can draw with (reduced motion: %s)", (reduce) => {
  preferReducedMotion(reduce);
  render(<Page className="card" />);
  const card = screen.getByText("First result");
  scrollTo(card);
  expect([...card.classList]).toEqual(["card", "kz-in"]);
});

it("leaves alone an element whose page sets `kz-in` itself", () => {
  preferReducedMotion(false);
  render(
    <>
      <p data-reveal="" className="kz-in">
        Shown by the page
      </p>
      <MotionObserver pauseOffscreen={false} />
    </>,
  );
  const card = screen.getByText("Shown by the page");
  expect(opacityOf(card)).toBe("1");
  expect(watched.has(card)).toBe(false);
});

/** Three sections of a page: the first on the screen, the others below it. */
const Sections = () => (
  <>
    {["one", "two", "three"].map((name) => (
      <section key={name} data-reveal="" data-testid={name}>
        <h2 id={name}>{name}</h2>
        <a href="#top">link of {name}</a>
      </section>
    ))}
  </>
);
const observed = (
  <>
    <Sections />
    <MotionObserver pauseOffscreen={false} />
  </>
);
const firstOnScreen = (el: Element) => ((el as HTMLElement).dataset.testid === "one" ? 100 : window.innerHeight + 200);
const opacities = () => ["one", "two", "three"].map((name) => opacityOf(screen.getByTestId(name)));

it("nothing is hidden before the observer runs", () => {
  preferReducedMotion(false);
  render(<Sections />);
  expect(opacities()).toEqual(["1", "1", "1"]);
});

it("a section appears once", () => {
  preferReducedMotion(false);
  topOf = firstOnScreen;
  render(observed);
  expect(opacities()).toEqual(["1", "0", "0"]);
  expect(watched.has(screen.getByTestId("one"))).toBe(false); // on the screen at once: never animated
  const two = screen.getByTestId("two");
  scrollTo(two);
  expect(opacities()).toEqual(["1", "1", "0"]);
  expect(watched.has(two)).toBe(false); // nothing hides it again
});

it("a tall section appears", () => {
  preferReducedMotion(false);
  render(observed);
  // Its first pixel is enough: no share of its height is asked, and no strip of the screen is left out.
  expect(options).toEqual([undefined]);
});

it("a focused section is visible", () => {
  preferReducedMotion(false);
  render(observed);
  act(() => screen.getByText("link of two").focus());
  expect(opacities()).toEqual(["0", "1", "0"]);
});

it("a section reached by the address of the page is visible", () => {
  preferReducedMotion(false);
  window.location.hash = "#two";
  render(observed);
  expect(opacities()).toEqual(["0", "1", "0"]);
});

it("reduced motion hides nothing", () => {
  preferReducedMotion(true);
  render(observed);
  expect(opacities()).toEqual(["1", "1", "1"]);
});

it("a block added later is hidden only when it is below the screen", async () => {
  preferReducedMotion(false);
  topOf = firstOnScreen;
  const { rerender } = render(<MotionObserver pauseOffscreen={false} />);
  await act(async () => rerender(observed));
  expect(opacities()).toEqual(["1", "0", "0"]);
});

/** The arrival's own rules, all under `no-preference`: from its media query to its first keyframes. */
const arrival = css.slice(css.indexOf("@media (prefers-reduced-motion: no-preference) {\n  [data-reveal=\"write\"]"), css.indexOf("@keyframes kz-write"));

it("a public section waits part by part, its frame never fades", () => {
  preferReducedMotion(false);
  render(
    <>
      <div data-reveal="section" data-testid="frame">
        <div className="kz-heading">Title</div>
        <div>Content</div>
      </div>
      <MotionObserver pauseOffscreen={false} />
    </>,
  );
  const frame = screen.getByTestId("frame");
  const parts = () => [frame, screen.getByText("Title"), screen.getByText("Content")].map(opacityOf);
  expect(parts()).toEqual(["1", "0", "0"]);
  scrollTo(frame);
  expect(parts()).toEqual(["1", "1", "1"]);
});

it("an arrival plays once, only for who accepts motion, and is never held half-way", () => {
  expect(arrival).not.toBe("");
  const animations = [...arrival.matchAll(/animation: (kz-\w+) [^;]*;/g)];
  expect(new Set(animations.map(([, name]) => name))).toEqual(new Set(["kz-write", "kz-rise", "kz-land"]));
  for (const [rule] of animations) {
    expect(rule).toMatch(/ backwards;$/); // at rest, the plain page
    expect(rule).not.toMatch(/infinite|both|forwards/);
  }
  expect(arrival.match(/animation-play-state: running !important/g)).toHaveLength(animations.length);
  // The off-screen pause has the same weight: the arrival wins by coming after it.
  expect(css.indexOf(arrival)).toBeGreaterThan(css.indexOf("[data-offscreen] :is("));
  // Nowhere else: outside the media query nothing plays them.
  expect(css.replace(arrival, "")).not.toMatch(/animation: kz-(write|rise|land)/);
});
