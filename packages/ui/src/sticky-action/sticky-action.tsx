"use client";

// The main action of a page, stuck to the bottom of a phone's screen while the page scrolls: put it
// as the last child of the page's `main` (a sticky element holds the viewport's edge inside its container). From `md` up it
// is not drawn — the page's own buttons are within reach. In `task` mode (a form to finish: a new invoice) it stays on every
// width. A `summary` (the next free time, the total) stands at its left, so the action and what it is about are both in view.
import * as React from "react";
import { tv } from "tailwind-variants";

import { isOnScreen } from "../media";

export const stickyAction = tv({
  base:
    "sticky bottom-0 z-30 border-t border-border-subtle bg-surface-1 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 " +
    // `hideWhileVisible`: the bar keeps its place (no layout shift) and slides out of the screen; under reduced motion it comes and goes at once.
    "transition-[opacity,translate] duration-200 motion-reduce:transition-none data-[hidden]:pointer-events-none data-[hidden]:translate-y-full data-[hidden]:opacity-0",
  variants: { mode: { phone: "md:hidden", task: "" } },
  defaultVariants: { mode: "phone" },
});

export type StickyActionProps = React.ComponentProps<"div"> & {
  /**
   * `phone`: the bar of a phone only. `task`: on every width, for a form the person is finishing.
   * @default "phone"
   */
  mode?: "phone" | "task";
  /**
   * What the action is about, at its left: the next free time on a phone's bar, or what a `task` commits
   * (`Total 1 250,00 $`; stacked above the action on a phone).
   */
  summary?: React.ReactNode;
  /**
   * A CSS selector of the page's own action (`#hero-book`): while it is on screen the bar is hidden, so a phone never shows
   * two « Book » at once. The bar keeps its place (no layout shift), cannot be focused or pressed while hidden.
   */
  hideWhileVisible?: string;
  /** The action: one `ButtonLink` (it takes the full width of a phone's bar that has no `summary`). */
  children: React.ReactNode;
};

/** The one action of a page, held at the bottom edge of a phone — or, in `task` mode, of the form on every width. */
export function StickyAction({ mode = "phone", summary, hideWhileVisible, className, children, ...props }: Readonly<StickyActionProps>) {
  const says = summary ? <p className="m-0 min-w-0 text-sm font-semibold tabular-nums text-fg">{summary}</p> : null;
  const [hidden, setHidden] = React.useState(false);
  React.useEffect(() => {
    if (!hideWhileVisible || typeof IntersectionObserver === "undefined") return;
    const target = ((): Element | null => {
      try {
        return document.querySelector(hideWhileVisible);
      } catch {
        return null;
      }
    })();
    if (!target) return;
    const observer = new IntersectionObserver((entries) => setHidden(isOnScreen(entries)));
    observer.observe(target);
    return () => {
      observer.disconnect();
      setHidden(false);
    };
  }, [hideWhileVisible]);
  return (
    <div className={stickyAction({ mode, className })} data-hidden={hidden ? "" : undefined} aria-hidden={hidden ? true : undefined} inert={hidden} {...props}>
      {mode === "task" ? (
        <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6 [&>*:last-child]:w-full md:[&>*:last-child]:w-auto">
          {says}
          {children}
        </div>
      ) : (
        <div className={says ? "flex items-center justify-between gap-3" : "mx-auto flex max-w-md flex-col [&>*]:w-full"}>
          {says}
          {children}
        </div>
      )}
    </div>
  );
}
