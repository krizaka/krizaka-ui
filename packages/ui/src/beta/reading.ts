// What the betas share to follow the reading: which of the rows of a block the reader has reached.
import * as React from "react";

import { clamp, useLatest } from "../media";

export interface Reading {
  /** The row being read, from 0. */
  readonly row: number;
  /** How far down the block the reading line is, in pixels. */
  readonly depth: number;
}

/** The rows of `box`, and where the reading line (a share of the screen's height) crosses them. */
export function readingOf(box: HTMLElement, rows: readonly Element[], share: number): Reading {
  const top = box.getBoundingClientRect().top;
  const line = globalThis.innerHeight * share;
  const reached = rows.findIndex((row) => row.getBoundingClientRect().bottom > line);
  return { row: reached === -1 ? rows.length - 1 : reached, depth: clamp(line - top, 0, box.offsetHeight) };
}

/**
 * Calls `onRead` with the row being read as the page scrolls or changes size, once a frame at most. `rows` is a CSS
 * selector inside `box`; `share` is where the eye is on the screen (0 top, 1 bottom), read at each change.
 */
export function useReading(box: React.RefObject<HTMLElement | null>, rows: string, share: () => number, onRead: (reading: Reading) => void) {
  const latest = useLatest({ share, onRead });
  React.useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const block = box.current;
      if (block) {
        latest.current.onRead(readingOf(block, [...block.querySelectorAll(rows)], latest.current.share()));
      }
    };
    const ask = () => {
      frame ||= requestAnimationFrame(read);
    };
    ask();
    globalThis.addEventListener("scroll", ask, { passive: true, capture: true });
    globalThis.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      globalThis.removeEventListener("scroll", ask, { capture: true });
      globalThis.removeEventListener("resize", ask);
    };
  }, [box, rows, latest]);
}
