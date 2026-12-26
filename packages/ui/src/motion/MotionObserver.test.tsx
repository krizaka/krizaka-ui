// What a person has seen stays on the page: the reveal of MotionObserver, read through the opacity motion.css gives.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { MotionObserver } from "./MotionObserver";

const css = readFileSync(join(import.meta.dirname, "..", "motion.css"), "utf8");
/** The reveal's own rules, so that reduced motion is shown by the observer and not by the media query below them. */
const rules = css.slice(css.indexOf("[data-reveal] {"), css.indexOf("/* A word that rolls in"));

/** What the page's observers watch: `scrollTo` brings an element into view. */
let watched: Map<Element, IntersectionObserverCallback>;
const scrollTo = (el: Element) => act(() => watched.get(el)?.([{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));

const preferReducedMotion = (reduce: boolean) => vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduce && query.includes("reduce") }) as MediaQueryList);
const opacityOf = (el: Element) => getComputedStyle(el).opacity;

beforeEach(() => {
  watched = new Map();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private readonly seen: IntersectionObserverCallback) {}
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
