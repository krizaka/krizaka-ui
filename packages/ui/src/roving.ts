// The one rule that moves the focus along a list of the library: the arrows, Home and End, with or without wrap,
// skipping disabled items. `nextIndex` is pure; `focusWithin` applies it to the items under a key event.
// A list names the keys it answers (`{ ...VERTICAL, ...ENDS }`), so its bundle holds no other.
// `listbox.ts` and `language-switch` keep their own few lines: every typical page loads them, and its import budget
// (`devx-budget.json`) never rises.
import type * as React from "react";

/** The keys a list answers, each with the way it walks: forward (1) or backward (-1). */
export type RovingKeys = Readonly<Partial<Record<string, 1 | -1>>>;

export const VERTICAL: RovingKeys = { ArrowUp: -1, ArrowDown: 1 };
export const HORIZONTAL: RovingKeys = { ArrowLeft: -1, ArrowRight: 1 };
/** Home walks forward to the first item, End backward to the last one. */
export const ENDS: RovingKeys = { Home: 1, End: -1 };

/** The items most lists move the focus along: links and enabled buttons. */
export const FOCUSABLE = "a[href], button:not(:disabled)";

export type RovingOptions = {
  keys: RovingKeys;
  /** Past an end, go round to the other end (default) or stay. */
  wrap?: boolean;
  /** An item the focus skips. */
  isDisabled?: (index: number) => boolean;
};

/** The item a key moves to from `at` (-1 when none is active) among `count`, or `null` when the key moves nothing. */
export function nextIndex(key: string, at: number, count: number, { keys, wrap = true, isDisabled }: RovingOptions): number | null {
  const step = keys[key];
  if (!step) return null;
  const outside = step > 0 ? -1 : count;
  let to = at < 0 || key in ENDS ? outside : at;
  for (let tried = 0; tried < count; tried += 1) {
    to += step;
    to = wrap ? (to + count) % count : Math.min(count - 1, Math.max(0, to));
    if (!isDisabled?.(to)) return to;
  }
  return null;
}

export type FocusOptions = RovingOptions & {
  /** The keys also enter the list while the focus is on none of its items. By default they are left to what has the focus: a field of the list, a button it draws through a portal (React events cross portals). */
  enter?: boolean;
};

/** Moves the focus along `items` (a selector) under `event.currentTarget`; returns the index focused, or `null` when the key did nothing. */
export function focusWithin(event: React.KeyboardEvent<HTMLElement>, items: string, options: FocusOptions): number | null {
  const all = [...event.currentTarget.querySelectorAll<HTMLElement>(items)];
  const here = all.findIndex((el) => el.contains(document.activeElement));
  const to = here >= 0 || options.enter ? nextIndex(event.key, here, all.length, options) : null;
  if (to !== null) {
    event.preventDefault();
    all[to]?.focus();
  }
  return to;
}
