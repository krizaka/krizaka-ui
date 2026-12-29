import { useEffect } from "react";

/** What gets `data-offscreen` while out of view: its animations pause (motion.css). */
const SCOPES = ".kz-backdrop, [data-motion-scope], main > section, main > header, footer";
const REVEAL = "[data-reveal]:not(.kz-in, [data-revealed])";
/** Marks an element as seen: `data-revealed` keeps it visible (React owns the classes, and writes the whole list again when one changes), `kz-in` is what a page draws with. */
const show = (el: Element) => {
  (el as HTMLElement).dataset.revealed = "";
  el.classList.add("kz-in");
  delete (el as HTMLElement).dataset.unseen;
};
/** How long after `load` the first screen's loops wait before they start (LCP first). */
const SETTLE_MS = 1200;

export interface MotionObserverProps {
  /**
   * Hold the loops of the page (`.kz-loop`, the backdrop's drift) still until the page has loaded and settled
   * (`html[data-motion="settling"]` → `"ready"`, about 1.2 s after `load`): nothing repaints the first screen while it
   * paints.
   * @default true
   */
  settle?: boolean;
  /**
   * Pause every animation of a scope while it is off screen (`data-offscreen` on `.kz-backdrop`,
   * `[data-motion-scope]` and the page's sections).
   * @default true
   */
  pauseOffscreen?: boolean;
}

/**
 * The Krizaka motion conductor. Mount it once at the root of the app; it renders nothing and keeps no animation frame
 * running. It hides every `[data-reveal]` element that is below the screen (`data-unseen`) and reveals it once as it enters
 * (including elements added later: client navigation needs nothing more); what is on the screen already is never hidden, and a
 * page whose script never runs shows everything. It pauses what is off screen, lets the first screen settle before its loops
 * start. Nothing follows the pointer (krizaka-ui#393: the spotlight and the magnetic buttons are retired). Under
 * prefers-reduced-motion everything is revealed at once.
 */
export function MotionObserver({ settle = true, pauseOffscreen = true }: Readonly<MotionObserverProps> = {}): null {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const setReady = () => {
      root.dataset.motion = "ready";
    };
    const ready = () => (settleTimer = setTimeout(setReady, SETTLE_MS));
    if (settle && !reduce && root.dataset.motion !== "ready") {
      root.dataset.motion = "settling";
      if (document.readyState === "complete") ready();
      else window.addEventListener("load", ready, { once: true });
    } else root.dataset.motion = "ready";

    // Its first pixel is enough: a block taller than the screen, or the last of the page, never waits for more.
    const revealIo = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          show(entry.target);
          revealIo.unobserve(entry.target);
        }
      }
    });
    const scopeIo = pauseOffscreen
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
          },
          { rootMargin: "120px 0px" },
        )
      : null;

    const reveal = (el: Element) => {
      if (reduce || el.getBoundingClientRect().top < globalThis.innerHeight) {
        show(el);
        return;
      }
      (el as HTMLElement).dataset.unseen = "";
      revealIo.observe(el);
    };
    const take = (el: Element) => {
      if (el.matches(REVEAL)) {
        reveal(el);
      }
      if (el.matches(SCOPES)) {
        scopeIo?.observe(el);
      }
    };
    const watch = (scope: ParentNode) => scope.querySelectorAll(`${REVEAL}, ${SCOPES}`).forEach(take);
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const record of records)
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            take(node);
            watch(node);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("load", ready);
      revealIo.disconnect();
      scopeIo?.disconnect();
      mo.disconnect();
    };
  }, [settle, pauseOffscreen]);

  return null;
}
