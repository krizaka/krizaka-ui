// The browser's clock and eyes, held by a test: frames run when it says so, and an element is in view when it says so.
import { act } from "@testing-library/react";
import { vi } from "vitest";

export interface Clock {
  /** Runs the frames of this many milliseconds, 40 ms apart. */
  readonly run: (ms: number) => void;
  /** How many frames are asked for and not run yet: 0 when nothing moves. */
  readonly waiting: () => number;
  /** Every observed element comes on screen, or leaves it. */
  readonly look: (seen: boolean) => void;
}

/** Stubs `requestAnimationFrame` and `IntersectionObserver` for one test; `vi.unstubAllGlobals()` gives them back. */
export function stubClock(): Clock {
  const frames = new Map<number, FrameRequestCallback>();
  const watchers = new Set<IntersectionObserverCallback>();
  let asked = 0;
  let now = 0;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    asked += 1;
    frames.set(asked, callback);
    return asked;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private readonly notify: IntersectionObserverCallback) {}
      observe() {
        watchers.add(this.notify);
      }
      unobserve() {
        watchers.delete(this.notify);
      }
      disconnect() {
        watchers.delete(this.notify);
      }
    },
  );
  const frame = () => {
    now += 40;
    const due = [...frames.values()];
    frames.clear();
    for (const callback of due) {
      callback(now);
    }
  };
  return {
    run: (ms) =>
      act(() => {
        for (let spent = 0; spent < ms; spent += 40) {
          frame();
        }
      }),
    waiting: () => frames.size,
    look: (seen) =>
      act(() => {
        for (const notify of [...watchers]) {
          notify([{ isIntersecting: seen }] as unknown as IntersectionObserverEntry[], {} as IntersectionObserver);
        }
      }),
  };
}
