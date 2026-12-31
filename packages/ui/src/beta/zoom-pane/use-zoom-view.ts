// The view of a pane, its measures and its moves. Client: it listens to the pointer, the wheel and the sizes.
import * as React from "react";

import { pinchView, wheelView } from "./gestures";
import { ACTUAL_SIZE, fitView, isView, keepInSight, panBy, shiftInto, viewOf, zoomAt, type ZoomLimits, type ZoomPoint, type ZoomRect, type ZoomSize, type ZoomView } from "./view";

// @fixed: pixels a pointer travels before a press is a drag, so a link of the content still opens
const DRAG_FROM = 4;
const NO_SIZE: ZoomSize = { width: 0, height: 0 };
const sizeOf = (el: HTMLElement | null): ZoomSize => (el ? { width: el.offsetWidth, height: el.offsetHeight } : NO_SIZE);
const sameSize = (a: ZoomSize, b: ZoomSize) => a.width === b.width && a.height === b.height;

type Options = Readonly<{ value?: ZoomView; defaultValue?: ZoomView; onChange?: (view: ZoomView) => void; limits: ZoomLimits }>;
type Box = React.RefObject<HTMLElement | null>;
type Latest = React.RefObject<{ view: ZoomView; limits: ZoomLimits; onChange?: (view: ZoomView) => void }>;
/** Draws a view; `eased` when it comes from a button, a key or a call, not from a hand on the content. */
type Show = (next: ZoomView, eased: boolean) => void;

const pointIn = (box: Box, e: { clientX: number; clientY: number }): ZoomPoint => {
  const at = box.current?.getBoundingClientRect();
  return { x: e.clientX - (at?.left ?? 0), y: e.clientY - (at?.top ?? 0) };
};

/** The sizes of the pane and of its content, followed; `onFirst` runs once, at the first measure of both. */
function useSizes(box: Box, layer: Box, onFirst: (content: ZoomSize, box: ZoomSize) => void) {
  const [sizes, setSizes] = React.useState({ box: NO_SIZE, content: NO_SIZE });
  const first = React.useRef<typeof onFirst | null>(onFirst);
  React.useLayoutEffect(() => {
    const measure = () => {
      const now = { box: sizeOf(box.current), content: sizeOf(layer.current) };
      setSizes((was) => (sameSize(was.box, now.box) && sameSize(was.content, now.content) ? was : now));
      if (!now.box.width || !now.content.width) {return;}
      first.current?.(now.content, now.box);
      first.current = null;
    };
    measure();
    if (typeof ResizeObserver === "undefined") {return;}
    const seen = new ResizeObserver(measure);
    if (box.current) {seen.observe(box.current);}
    if (layer.current) {seen.observe(layer.current);}
    return () => seen.disconnect();
  }, [box, layer]);
  return sizes;
}

/** React listens to the wheel passively: only a listener of our own may keep the page from scrolling. */
function useWheel(box: Box, latest: Latest, show: Show) {
  React.useEffect(() => {
    const el = box.current;
    if (!el) {return;}
    const wheel = (e: WheelEvent) => {
      const { view: from, limits } = latest.current;
      const next = wheelView(from, pointIn(box, e), e, limits);
      // At its limit the pane lets the page scroll; a trackpad pinch never zooms the page around it.
      if (next.zoom === from.zoom && !e.ctrlKey) {return;}
      e.preventDefault();
      show(next, false);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [box, latest, show]);
}

/**
 * The browser scrolls the box to show a link that takes the focus or a word it finds: that scroll becomes a move of the view.
 * A press gives the focus too, to a link already under the hand: the view stays.
 */
function useReveal(box: Box, latest: Latest, show: Show) {
  const pressed = React.useRef(false);
  /** The focus of a press, by mouse or by touch, comes in the same task as its `mousedown`. */
  const onMouseDown = () => {
    pressed.current = true;
    setTimeout(() => {
      pressed.current = false;
    });
  };
  const settle = (dx: number, dy: number) => {
    const el = box.current;
    if (!el) {return;}
    const { scrollLeft, scrollTop } = el;
    el.scrollTo({ left: 0, top: 0, behavior: "instant" });
    if (pressed.current) {return;}
    if (dx - scrollLeft || dy - scrollTop) {show(panBy(latest.current.view, dx - scrollLeft, dy - scrollTop), false);}
  };
  const onFocus = (e: React.FocusEvent) => {
    if (e.target === e.currentTarget) {return;}
    const { width, height } = sizeOf(box.current);
    const from = pointIn(box, { clientX: 0, clientY: 0 });
    const at = e.target.getBoundingClientRect();
    settle(shiftInto(at.left + from.x, at.right + from.x, width), shiftInto(at.top + from.y, at.bottom + from.y, height));
  };
  return { onScroll: () => settle(0, 0), onFocus, onMouseDown };
}

/** One finger or the mouse moves the content, two fingers zoom it. */
function useHand(box: Box, latest: Latest, show: Show) {
  const fingers = React.useRef(new Map<number, ZoomPoint>());
  const dragged = React.useRef(false);
  const start = React.useRef<ZoomPoint>({ x: 0, y: 0 });
  const [held, setHeld] = React.useState(false);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) {return;}
    if (fingers.current.size === 0) {
      dragged.current = false;
      start.current = pointIn(box, e);
    }
    fingers.current.set(e.pointerId, pointIn(box, e));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    fingers.current.delete(e.pointerId);
    if (fingers.current.size === 0) {setHeld(false);}
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const was = fingers.current.get(e.pointerId);
    if (!was) {return;}
    if (e.buttons === 0) {
      onPointerUp(e); // released outside, before the pane held the pointer
      return;
    }
    const now = pointIn(box, e);
    if (!dragged.current && fingers.current.size === 1 && Math.hypot(now.x - start.current.x, now.y - start.current.y) < DRAG_FROM) {return;}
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
  /** The click that ends a drag opens nothing; one from the keyboard (`detail` 0) always acts. */
  const onClickCapture = (e: React.MouseEvent) => {
    if (!dragged.current || e.detail === 0) {return;}
    dragged.current = false;
    e.preventDefault();
    e.stopPropagation();
  };
  /** The browser's own drag of a link or a picture would take the pointer away. */
  const onDragStart = (e: React.DragEvent) => e.preventDefault();
  return { held, hand: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, onClickCapture, onDragStart } };
}

/** The moves asked with a button, a key, the minimap or a call. */
function useMoves(box: Box, layer: Box, latest: Latest, show: Show) {
  return React.useMemo(() => {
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
  }, [box, layer, latest, show]);
}

export function useZoomView({ value, defaultValue, onChange, limits }: Options) {
  const box = React.useRef<HTMLElement>(null);
  const layer = React.useRef<HTMLDivElement>(null);
  const [own, setOwn] = React.useState<ZoomView>(defaultValue ?? ACTUAL_SIZE);
  const [glide, setGlide] = React.useState(false);
  const view = value ?? own;
  const latest: Latest = React.useRef({ view, limits, onChange });
  React.useLayoutEffect(() => {
    latest.current = { view, limits, onChange };
  });

  const show = React.useCallback<Show>((next, eased) => {
    if (!isView(next)) {return;}
    const kept = keepInSight(next, sizeOf(layer.current), sizeOf(box.current));
    latest.current.view = kept; // two moves of one frame add up
    setGlide(eased);
    setOwn(kept);
    latest.current.onChange?.(kept);
  }, []);

  const asked = value !== undefined || defaultValue !== undefined;
  // No view asked for: the pane opens on the whole drawing, once.
  const sizes = useSizes(box, layer, (content, room) => {
    if (!asked) {show(fitView(content, room, latest.current.limits), false);}
  });
  useWheel(box, latest, show);
  const { held, hand } = useHand(box, latest, show);
  const reveal = useReveal(box, latest, show);
  const moves = useMoves(box, layer, latest, show);
  return { box, layer, view, sizes, glide, held, hand: { ...hand, ...reveal }, moves };
}
