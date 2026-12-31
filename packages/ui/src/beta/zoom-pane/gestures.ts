// Pure: what a wheel, a drag or a pinch does to a view.
import { panBy, zoomAt, type ZoomLimits, type ZoomPoint, type ZoomView } from "./view";

// @fixed: zoom per pixel of wheel; a trackpad pinch (sent as ctrl + wheel) gives small deltas, so it counts more
const WHEEL_SPEED = 0.0015;
const PINCH_SPEED = 0.01;
// @fixed: pixels of one line, for a wheel that counts in lines (deltaMode 1)
const LINE = 16;
// @fixed: and one that counts in pages (deltaMode 2)
const PAGE = 400;

export function wheelView(view: ZoomView, at: ZoomPoint, wheel: Pick<WheelEvent, "deltaY" | "deltaMode" | "ctrlKey">, limits: ZoomLimits): ZoomView {
  const pixels = wheel.deltaY * ([1, LINE, PAGE][wheel.deltaMode] ?? 1);
  return zoomAt(view, at, view.zoom * Math.exp(-pixels * (wheel.ctrlKey ? PINCH_SPEED : WHEEL_SPEED)), limits);
}

const middle = ([a, b]: readonly [ZoomPoint, ZoomPoint]): ZoomPoint => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const gap = ([a, b]: readonly [ZoomPoint, ZoomPoint]) => Math.hypot(a.x - b.x, a.y - b.y) || 1;

/** Two fingers: the content between them follows their middle and grows with their distance. */
export function pinchView(view: ZoomView, before: readonly [ZoomPoint, ZoomPoint], after: readonly [ZoomPoint, ZoomPoint], limits: ZoomLimits): ZoomView {
  const from = middle(before);
  const to = middle(after);
  return zoomAt(panBy(view, to.x - from.x, to.y - from.y), to, (view.zoom * gap(after)) / gap(before), limits);
}
