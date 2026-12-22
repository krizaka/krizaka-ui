// The one rule that moves the focus along a list of the library: the arrows, Home and End, with or without wrap,
// skipping disabled items. `nextIndex` is pure; `focusWithin` applies it to the focusable items under a key event.
import type * as React from "react";

export const ARROWS = {
  vertical: { prev: ["ArrowUp"], next: ["ArrowDown"] },
  horizontal: { prev: ["ArrowLeft"], next: ["ArrowRight"] },
  both: { prev: ["ArrowUp", "ArrowLeft"], next: ["ArrowDown", "ArrowRight"] },
} as const;

/** The items a list moves the focus along: links and enabled buttons. */
export const FOCUSABLE = "a[href], button:not(:disabled)";

export type RovingOptions = {
  /** Which arrows move: up/down, left/right, or both. */
  axis: keyof typeof ARROWS;
  /** Past an end, go round to the other end (default) or stay. */
  wrap?: boolean;
  /** Whether Home and End jump to the ends (default). */
  homeEnd?: boolean;
  /** An item the focus skips. */
  isDisabled?: (index: number) => boolean;
};

/** The first reachable index from `from` in direction `delta`, or `null` when there is none. */
function scan(from: number, delta: 1 | -1, count: number, wrap: boolean, isDisabled: (index: number) => boolean): number | null {
  for (let step = 1; step <= count; step += 1) {
    const raw = from + delta * step;
    if (!wrap && (raw < 0 || raw >= count)) return null;
    const index = (raw + count * 2) % count;
    if (!isDisabled(index)) return index;
  }
  return null;
}

/** The item a key moves to from `at` (-1 when none is active) among `count`, or `null` when the key moves nothing. */
export function nextIndex(key: string, at: number, count: number, { axis, wrap = true, homeEnd = true, isDisabled = () => false }: RovingOptions): number | null {
  if (count <= 0) return null;
  if (homeEnd && key === "Home") return scan(-1, 1, count, true, isDisabled);
  if (homeEnd && key === "End") return scan(count, -1, count, true, isDisabled);
  const arrows: { prev: readonly string[]; next: readonly string[] } = ARROWS[axis];
  if (!arrows.next.includes(key) && !arrows.prev.includes(key)) return null;
  const delta = arrows.next.includes(key) ? 1 : -1;
  const from = at < 0 ? (delta > 0 ? -1 : count) : at;
  const found = scan(from, delta, count, wrap, isDisabled);
  // Without wrap the focus stays on the item at an end.
  return found ?? (wrap || at < 0 ? null : at);
}

/** Moves the focus along the items under `event.currentTarget`; returns the index focused, or `null` when the key did nothing. */
export function focusWithin(event: React.KeyboardEvent<HTMLElement>, options: RovingOptions & { items?: string }): number | null {
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>(options.items ?? FOCUSABLE)];
  const here = items.findIndex((el) => el === document.activeElement || el.contains(document.activeElement));
  const to = nextIndex(event.key, here, items.length, options);
  if (to === null) return null;
  event.preventDefault();
  items[to]?.focus();
  return to;
}
