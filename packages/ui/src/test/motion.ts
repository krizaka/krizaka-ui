// The browser's motion, recorded: happy-dom has no layout and plays no animation. `stubMotion()` keeps every
// `element.animate(…)` call (its frames, whether it was cancelled) and gives the elements the boxes a test decides.
import { vi } from "vitest";

export interface Animated {
  readonly target: HTMLElement;
  readonly frames: Keyframe[];
  readonly options: KeyframeAnimationOptions;
  cancelled: boolean;
  /** Ends the animation, as the browser does when its time is up. */
  readonly finish: () => void;
}
type Box = { x: number; y: number; width: number; height: number };

/** Records one animation; `finish` and `cancel` fire the events a component listens to. */
function animationOf(target: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) {
  const events = new EventTarget();
  const record: Animated = { target, frames, options, cancelled: false, finish: () => events.dispatchEvent(new Event("finish")) };
  const cancel = () => {
    record.cancelled = true;
    events.dispatchEvent(new Event("cancel"));
  };
  const animation = { cancel, finish: record.finish, addEventListener: events.addEventListener.bind(events) } as unknown as Animation;
  return { record, animation };
}

/** Stubs the browser's motion for one test; `vi.unstubAllGlobals()` afterwards gives the globals back. */
export function stubMotion() {
  const played: Animated[] = [];
  const observers = new Map<Element, () => void>();
  const translates = new Map<Element, string>();
  let reduced = false;
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduced && query.includes("prefers-reduced-motion"), addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      readonly #changed: () => void;
      constructor(changed: () => void) {
        this.#changed = changed;
      }
      observe(target: Element) {
        observers.set(target, this.#changed);
      }
      disconnect() {}
      unobserve() {}
    },
  );
  Element.prototype.animate = function (this: HTMLElement, frames, options) {
    const { record, animation } = animationOf(this, frames as Keyframe[], options as KeyframeAnimationOptions);
    played.push(record);
    return animation;
  };
  Element.prototype.getAnimations = () => [];
  const setHeight = (el: HTMLElement, height: number) => Object.defineProperty(el, "offsetHeight", { configurable: true, value: height });
  return {
    played,
    /** The reader asks for less motion. */
    reduce: () => {
      reduced = true;
    },
    /** The box of every element, from a rule of the test. */
    layout: (boxOf: (el: Element) => Box) => {
      Element.prototype.getBoundingClientRect = function (this: Element) {
        const { x, y, width, height } = boxOf(this);
        // As in a browser, the box says where the element is drawn: its running slide included.
        const [dx = 0, dy = 0] = (translates.get(this) ?? "").split(" ").map((part) => Number.parseFloat(part) || 0);
        return new DOMRect(x + dx, y + dy, width, height);
      };
    },
    setHeight,
    /** The element is laid out at this height, and its observer hears of it. */
    resize: (el: HTMLElement, height: number) => {
      setHeight(el, height);
      observers.get(el)?.();
    },
    /** Where a running slide has brought the element. */
    setTranslate: (el: HTMLElement, translate: string) => {
      translates.set(el, translate);
      const computed = getComputedStyle.bind(globalThis);
      vi.stubGlobal("getComputedStyle", (target: Element) => (target === el ? { translate, getPropertyValue: () => "" } : computed(target)));
    },
  };
}
