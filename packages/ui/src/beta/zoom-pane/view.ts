// Pure: where a zoomed layer stands in its box. A point of the content at (cx, cy) is drawn at (x + cx * zoom, y + cy * zoom).

/** The view of a pane: the offset of its content, in pixels of the pane, and its zoom (1 is the content's own size). */
export type ZoomView = { x: number; y: number; zoom: number };
/** A rectangle of the content, in the content's own pixels. */
export type ZoomRect = { x: number; y: number; width: number; height: number };
export type ZoomSize = { width: number; height: number };
export type ZoomLimits = { min: number; max: number };
export type ZoomPoint = { x: number; y: number };

// @fixed: the share of the box left around what is fitted, so an outline never touches the edge
const FIT_ROOM = 0.94;
// @fixed: the pixels of content that always stay in the box, so a drag never loses the drawing
const KEEP = 48;

export const ACTUAL_SIZE: ZoomView = { x: 0, y: 0, zoom: 1 };

const between = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

// @fixed: a zoom of nothing could never grow again
const LEAST = 0.001;

export const clampZoom = (zoom: number, { min, max }: ZoomLimits): number => between(zoom, Math.max(LEAST, min), max);
export const isView = (view: ZoomView): boolean => [view.x, view.y, view.zoom].every(Number.isFinite);

/** How far to move an element drawn from `low` to `high` so that it stands between 0 and `room`; its start wins when it is larger. */
export function shiftInto(low: number, high: number, room: number): number {
  if (low < 0 || high - low > room) {return -low;}
  return Math.min(0, room - high);
}

/** The view at `zoom`, the content under `point` (in pixels of the pane) staying under it. */
export function zoomAt(view: ZoomView, point: ZoomPoint, zoom: number, limits: ZoomLimits): ZoomView {
  const next = clampZoom(zoom, limits);
  const ratio = next / view.zoom;
  return { x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio, zoom: next };
}

export const panBy = (view: ZoomView, dx: number, dy: number): ZoomView => ({ ...view, x: view.x + dx, y: view.y + dy });

/** The view that centres `rect` in the box, at the zoom that shows it whole (never above `limits.max`). */
export function viewOf(rect: ZoomRect, box: ZoomSize, limits: ZoomLimits): ZoomView {
  const whole = Math.min(box.width / (rect.width || 1), box.height / (rect.height || 1)) * FIT_ROOM;
  const zoom = clampZoom(whole, limits);
  return { x: box.width / 2 - (rect.x + rect.width / 2) * zoom, y: box.height / 2 - (rect.y + rect.height / 2) * zoom, zoom };
}

/** The view that shows the whole content: reduced when it is larger than the box, never enlarged. */
export const fitView = (content: ZoomSize, box: ZoomSize, limits: ZoomLimits): ZoomView =>
  viewOf({ x: 0, y: 0, ...content }, box, { min: limits.min, max: Math.min(1, limits.max) });

/** The view moved back so that a strip of the content stays in the box. Unknown sizes (before the first measure) change nothing. */
export function keepInSight(view: ZoomView, content: ZoomSize, box: ZoomSize): ZoomView {
  if (!content.width || !content.height || !box.width || !box.height) {return view;}
  const strip = (inside: number, room: number) => Math.min(KEEP, inside, room);
  const w = content.width * view.zoom;
  const h = content.height * view.zoom;
  const sx = strip(w, box.width);
  const sy = strip(h, box.height);
  return { ...view, x: between(view.x, sx - w, box.width - sx), y: between(view.y, sy - h, box.height - sy) };
}

/** The part of the content in view, in the content's pixels, cut at its edges: what the minimap frames. */
export function partInView(view: ZoomView, content: ZoomSize, box: ZoomSize): ZoomRect {
  const left = between(-view.x / view.zoom, 0, content.width);
  const top = between(-view.y / view.zoom, 0, content.height);
  const right = between((box.width - view.x) / view.zoom, 0, content.width);
  const bottom = between((box.height - view.y) / view.zoom, 0, content.height);
  return { x: left, y: top, width: right - left, height: bottom - top };
}
