// What the betas share to play a motion: may this element move, and over which of the motion tokens (motion.css).

/** The browser can animate, and the reader did not ask for less motion. Asked at each change: the preference may move. */
export function mayMove(el: Element): boolean {
  return typeof el.animate === "function" && !globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The tokens of each motion, with the values that stand when motion.css is not loaded. */
const TIMINGS = {
  /** What arrives or goes to its place. */
  arrive: { duration: "--kz-motion-duration-base", easing: "--kz-motion-ease-out", fallback: { duration: 220, easing: "ease-out" } },
  /** What leaves: quicker, and mostly gone at once, because the others are already coming into its place. */
  leave: { duration: "--kz-motion-duration-fast", easing: "--kz-motion-ease-out", fallback: { duration: 150, easing: "ease-out" } },
} as const;

/** `220ms` or `.22s` (a minified stylesheet) in milliseconds. */
const milliseconds = (value: string) => Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);

/** The duration and the curve of a motion, read from the tokens where the element is. */
export function timingOf(el: Element, motion: keyof typeof TIMINGS): { duration: number; easing: string } {
  const { duration, easing, fallback } = TIMINGS[motion];
  const style = getComputedStyle(el);
  const length = milliseconds(style.getPropertyValue(duration).trim());
  return { duration: Number.isFinite(length) ? length : fallback.duration, easing: style.getPropertyValue(easing).trim() || fallback.easing };
}
