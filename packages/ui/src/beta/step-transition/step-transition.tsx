// Client (it reads the page's layout). Several steps in one place: when `step` changes, the new one arrives from its side and
// the height follows, with the Web Animations API. Not a view transition: while one plays, its layer covers the page and
// takes the clicks. The old step is gone at once, so nothing is ever drawn, read or reached twice.
import * as React from "react";

import { mayMove, timingOf } from "../play";

/** How far the new step comes from: enough to read the direction, too little to travel. */
const TRAVEL_PX = 24;
/** While it plays: no sideways scroll on a phone. Never cut below, where a button would not take a click before the height is there. */
const CLIP = { overflowX: "clip", overflowY: "visible", overflowClipMargin: "4px" };
const HEADING = "h1, h2, h3, h4, h5, h6, [role=heading]";

export type StepTransitionProps = React.ComponentProps<"div"> & {
  /** The position of the step shown. Larger than before: it arrives from the right; smaller: from the left. For a date, `Date.parse(…)`. */
  step: number;
  /** A CSS selector of the part that moves inside the step; the rest stays in place (its controls). Default: the whole step. */
  moves?: string;
  /** After a change, moves the focus to the first heading of the step, or to the step itself when it has none. Default `true`. */
  focusHeading?: boolean;
};

/** What moves: the whole step, or the parts asked for — never one inside another, which would travel twice. */
function movingParts(content: HTMLElement, moves: string | undefined): HTMLElement[] {
  if (!moves) {
    return [content];
  }
  const parts = [...content.querySelectorAll<HTMLElement>(moves)];
  return parts.filter((part) => !parts.some((other) => other !== part && other.contains(part)));
}

function focusStep(content: HTMLElement) {
  const target = content.querySelector<HTMLElement>(HEADING) ?? content;
  if (!target.hasAttribute("tabindex")) {
    target.tabIndex = -1;
  }
  target.focus();
}

/** Plays the arrival: the parts come from `side` (1: the right, -1: the left), the stage goes from the old height to its own. */
function playArrival(stage: HTMLElement, parts: readonly HTMLElement[], side: number, oldHeight: number | null): Animation[] {
  const timing = timingOf(stage, "arrive");
  const newHeight = stage.offsetHeight;
  const heights = oldHeight === null ? [CLIP, CLIP] : [oldHeight, newHeight].map((height) => ({ ...CLIP, height: `${height}px` }));
  const slide = [
    { opacity: 0, translate: `${side * TRAVEL_PX}px` },
    { opacity: 1, translate: "0px" },
  ];
  return [stage.animate(heights, timing), ...parts.map((part) => part.animate(slide, timing))];
}

/** One place, several steps: the new step arrives in the direction of travel, the height follows, the focus goes to its heading. */
export function StepTransition({ step, moves, focusHeading = true, children, ...props }: Readonly<StepTransitionProps>) {
  const content = React.useRef<HTMLDivElement>(null);
  const shown = React.useRef(step);
  const height = React.useRef<number | null>(null);
  const playing = React.useRef<Animation[]>([]);

  React.useLayoutEffect(() => {
    const stage = content.current!.parentElement!;
    // The height on screen, kept: when the step changes, the page already holds the new one.
    const sizes = new ResizeObserver(() => {
      height.current = stage.offsetHeight;
    });
    sizes.observe(stage);
    return () => sizes.disconnect();
  }, []);

  React.useLayoutEffect(() => {
    const before = shown.current;
    shown.current = step;
    if (before === step) {
      return;
    }
    const now = content.current!;
    for (const animation of playing.current) {
      animation.cancel();
    }
    playing.current = [];
    if (focusHeading) {
      focusStep(now);
    }
    if (mayMove(now)) {
      playing.current = playArrival(now.parentElement!, movingParts(now, moves), step > before ? 1 : -1, height.current);
    }
  }, [step, moves, focusHeading]);

  return (
    <div {...props}>
      <div ref={content}>{children}</div>
    </div>
  );
}
