// The two hooks of the drawn scenes: the landscape, fetched when the scene comes near, and the frames, asked for only
// while something moves.
import * as React from "react";

import { isOnScreen, useLatest } from "../../media";
import type { World, WorldPlan } from "./world";

/** Longest step between two frames, in seconds: after a slow one, the journey goes on, it does not jump. */
const LONGEST_FRAME = 0.05;

/**
 * Fetches the landscape once the canvas is near the screen, then prepares it. Until then, or when the file cannot be read,
 * the scene is its words and its flat sky. `onReady` receives it, and also runs at each change of size.
 */
export function useWorld(canvas: React.RefObject<HTMLCanvasElement | null>, plan: WorldPlan, onReady: (world: World | null) => void) {
  const world = React.useRef<World | null>(null);
  const latest = useLatest(onReady);
  React.useEffect(() => {
    const element = canvas.current!;
    let left = false;
    const sizes = new ResizeObserver(() => {
      world.current?.fit();
      latest.current(world.current);
    });
    const load = async () => {
      const { createWorld } = await import("./journey-world");
      if (left) {
        return;
      }
      world.current = createWorld(element, plan);
      sizes.observe(element);
      latest.current(world.current);
      element.dataset.drawn = "";
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (isOnScreen(entries)) {
          near.disconnect();
          // Offline, or a file gone after a release: the words are the page, the picture is not.
          load().catch(() => undefined);
        }
      },
      { rootMargin: "400px 0px" },
    );
    near.observe(element);
    return () => {
      left = true;
      near.disconnect();
      sizes.disconnect();
      world.current = null;
    };
  }, [canvas, plan, latest]);
  return world;
}

/** Calls `onFrame(seconds)` at each frame while `running`; none is asked for otherwise. `onFrame` returns `false` to rest. */
export function useFrames(running: boolean, onFrame: (seconds: number) => boolean) {
  const latest = useLatest(onFrame);
  React.useEffect(() => {
    if (!running) {
      return;
    }
    let before: number | null = null;
    let frame = requestAnimationFrame(function tick(now) {
      const seconds = before === null ? 0 : Math.min(LONGEST_FRAME, (now - before) / 1000);
      before = now;
      if (seconds === 0 || latest.current(seconds)) {
        frame = requestAnimationFrame(tick);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [running, latest]);
}
