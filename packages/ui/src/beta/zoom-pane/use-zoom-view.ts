// The view of a pane, its measures and its moves. Client: it listens to the pointer, the wheel and the sizes.
import * as React from "react";

import { pinchView, wheelView } from "./gestures";
import { ACTUAL_SIZE, fitView, keepInSight, panBy, viewOf, zoomAt, type ZoomLimits, type ZoomPoint, type ZoomRect, type ZoomSize, type ZoomView } from "./view";

// @fixed: pixels a pointer travels before a press is a drag, so a link of the content still opens
const DRAG_FROM = 4;
const NO_SIZE: ZoomSize = { width: 0, height: 0 };
const sizeOf = (el: HTMLElement | null): ZoomSize => (el ? { width: el.offsetWidth, height: el.offsetHeight } : NO_SIZE);
const sameSize = (a: ZoomSize, b: ZoomSize) => a.width === b.width && a.height === b.height;

type Options = Readonly<{ value?: ZoomView; defaultValue?: ZoomView; onChange?: (view: ZoomView) => void; limits: ZoomLimits }>;

export function useZoomView({ value, defaultValue, onChange, limits }: Options) {
  const box = React.useRef<HTMLDivElement>(null);
  const layer = React.useRef<HTMLDivElement>(null);
  const [own, setOwn] = React.useState<ZoomView>(defaultValue ?? ACTUAL_SIZE);
  const [sizes, setSizes] = React.useState({ box: NO_SIZE, content: NO_SIZE });
  // `glide`: the last move came from a button, a key or a call, not from a hand on the content.
  const [glide, setGlide] = React.useState(false);
  const view = value ?? own;
  const latest = React.useRef({ view, limits, onChange });
  React.useLayoutEffect(() => {
    latest.current = { view, limits, onChange };
  });

  const show = React.useCallback((next: ZoomView, eased: boolean) => {
    const kept = keepInSight(next, sizeOf(layer.current), sizeOf(box.current));
    latest.current.view = kept; // two moves of one frame add up
    setGlide(eased);
    setOwn(kept);
    latest.current.onChange?.(kept);
  }, []);

  const openWhole = React.useRef(value === undefined && defaultValue === undefined);
  React.useLayoutEffect(() => {
    const measure = () => {
      const now = { box: sizeOf(box.current), content: sizeOf(layer.current) };
      setSizes((was) => (sameSize(was.box, now.box) && sameSize(was.content, now.content) ? was : now));
      if (!openWhole.current || !now.box.width || !now.content.width) return;
      openWhole.current = false; // no view asked for: the pane opens on the whole drawing, once
      show(fitView(now.content, now.box, latest.current.limits), false);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const seen = new ResizeObserver(measure);
    if (box.current) seen.observe(box.current);
    if (layer.current) seen.observe(layer.current);
    return () => seen.disconnect();
  }, [show]);

  const pointIn = React.useCallback((e: { clientX: number; clientY: number }): ZoomPoint => {
    const at = box.current?.getBoundingClientRect();
    return { x: e.clientX - (at?.left ?? 0), y: e.clientY - (at?.top ?? 0) };
  }, []);

  // React listens to the wheel passively: only a listener of our own may keep the page from scrolling.
  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      show(wheelView(latest.current.view, pointIn(e), e, latest.current.limits), false);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [pointIn, show]);

  const fingers = React.useRef(new Map<number, ZoomPoint>());
  const dragged = React.useRef(false);
  const start = React.useRef<ZoomPoint>({ x: 0, y: 0 });
  const [held, setHeld] = React.useState(false);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if (fingers.current.size === 0) {
      dragged.current = false;
      start.current = pointIn(e);
    }
    fingers.current.set(e.pointerId, pointIn(e));
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const was = fingers.current.get(e.pointerId);
    if (!was) return;
    const now = pointIn(e);
    if (!dragged.current && fingers.current.size === 1 && Math.hypot(now.x - start.current.x, now.y - start.current.y) < DRAG_FROM) return;
    if (!dragged.current) {
      dragged.current = true;
      setHeld(true);
    }
    box.current?.setPointerCapture?.(e.pointerId);
    const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
    fingers.current.set(e.pointerId, now);
    const { view: from, limits: within } = latest.current;
    show(other ? pinchView(from, [was, other], [now, other], within) : panBy(from, now.x - was.x, now.y - was.y), false);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    fingers.current.delete(e.pointerId);
    if (fingers.current.size === 0) setHeld(false);
  };
  /** The click that ends a drag opens nothing. */
  const onClickCapture = (e: React.MouseEvent) => {
    if (!dragged.current) return;
    dragged.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  const moves = React.useMemo(() => {
    const centre = (): ZoomPoint => {
      const { width, height } = sizeOf(box.current);
      return { x: width / 2, y: height / 2 };
    };
    const zoomTo = (zoom: number) => show(zoomAt(latest.current.view, centre(), zoom, latest.current.limits), true);
    return {
      zoomBy: (factor: number) => zoomTo(latest.current.view.zoom * factor),
      reset: () => zoomTo(1),
      pan: (dx: number, dy: number) => show(panBy(latest.current.view, dx, dy), true),
      fit: () => show(fitView(sizeOf(layer.current), sizeOf(box.current), latest.current.limits), true),
      focusOn: (rect: ZoomRect) => show(viewOf(rect, sizeOf(box.current), latest.current.limits), true),
      /** Centres the view on a point of the content: a drag on the minimap. */
      centreOn: (point: ZoomPoint) => {
        const { zoom } = latest.current.view;
        const c = centre();
        show({ x: c.x - point.x * zoom, y: c.y - point.y * zoom, zoom }, false);
      },
    };
  }, [show]);

  const hand = { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onClickCapture };
  return { box, layer, view, sizes, glide, held, hand, moves };
}
