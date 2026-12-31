// Client: a viewport over a drawing larger than its box. One inner layer moves with a CSS transform, so what it holds is not
// rendered again while it moves; the pointer, the touch and the keyboard do the same things.
import * as React from "react";
import { tv } from "tailwind-variants";

import { IconButton } from "../../button";
import { useMotionTier } from "../../motion-tier";
import { Minimap } from "./minimap";
import { useZoomView } from "./use-zoom-view";
import { clampZoom, partInView, type ZoomRect, type ZoomView } from "./view";

export const zoomPane = tv({
  slots: {
    root: "relative isolate overflow-hidden rounded-lg border border-border-control bg-surface-0",
    viewport: "h-full w-full cursor-grab touch-none overflow-hidden outline-none select-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus data-[held=true]:cursor-grabbing",
    layer: "h-max w-max origin-top-left",
    controls: "absolute right-2 bottom-2 z-10 flex items-center gap-1 rounded-md border border-border-control bg-surface-0 p-1",
    level: "min-w-12 text-center text-xs font-medium tabular-nums text-fg",
    minimap: "absolute top-2 right-2 z-10 max-h-28 w-32 touch-none overflow-hidden rounded-md border border-border-control bg-surface-1",
    frame: "pointer-events-none absolute border-2 border-accent",
  },
  variants: {
    // The moves the reader asked for with a button, a key or a call; a hand on the content is followed at once.
    glide: { true: { layer: "transition-transform duration-(--kz-motion-duration-base) ease-(--kz-motion-ease-out)" } },
  },
});

// @fixed: one press of a button or a key zooms by a quarter
const STEP = 1.25;
// @fixed: one press of an arrow moves by this many pixels
const PAN = 64;

const ZoomLevel = React.createContext(1);
/** The zoom of the pane around: a host draws more detail as it grows. 1 outside a pane. */
export const useZoomLevel = (): number => React.useContext(ZoomLevel);

export type ZoomPaneLabels = {
  zoomIn: string;
  zoomOut: string;
  reset: string;
  fit: string;
  /** The zoom in words: `(percent) => "Zoom 120%"`. */
  level: (percent: number) => string;
};
export const zoomPaneLabels: ZoomPaneLabels = { zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Actual size", fit: "Show all", level: (percent) => `${percent}%` };

export type ZoomPaneHandle = {
  /** Shows the whole content. */
  fit: () => void;
  /** Centres on a rectangle of the content, at the zoom that shows it whole. */
  focusOn: (rect: ZoomRect) => void;
};

export type ZoomPaneProps = Omit<React.ComponentProps<"div">, "ref" | "onChange" | "defaultValue"> & {
  /** What is read by zooming: its accessible name, passed translated. */
  label: string;
  /** The view (controlled), with `onChange`. */
  value?: ZoomView;
  /** The first view. With neither `value` nor `defaultValue`, the pane opens on the whole content. */
  defaultValue?: ZoomView;
  /** Called with the view at each move. */
  onChange?: (view: ZoomView) => void;
  /**
   * The smallest zoom, also for "Show all": give less for a very large drawing.
   * @default 0.1
   */
  min?: number;
  /**
   * The largest zoom.
   * @default 4
   */
  max?: number;
  /**
   * The buttons: zoom out, the level, zoom in, actual size, show all.
   * @default true
   */
  controls?: boolean;
  /** A small plan with the part in view: `true` draws the content's outline, a node (a light SVG of the content) is drawn in it. */
  minimap?: React.ReactNode;
  /** The words of the buttons, passed translated. */
  labels?: Partial<ZoomPaneLabels>;
  /** `fit()` and `focusOn(rect)`. */
  ref?: React.Ref<ZoomPaneHandle>;
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const DRAWN = {
  zoomOut: "M5 12h14",
  zoomIn: "M12 5v14M5 12h14",
  reset: "M6 8l2-1v10M16 8l2-1v10M12 10v.01M12 15v.01",
  fit: "M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5",
} as const;

export function ZoomPane({ label, value, defaultValue, onChange, min = 0.1, max = 4, controls = true, minimap, labels: given, className, children, ref, ...props }: Readonly<ZoomPaneProps>) {
  const labels = { ...zoomPaneLabels, ...given };
  const { box, layer, view, sizes, glide, held, hand, moves } = useZoomView({ value, defaultValue, onChange, limits: { min, max } });
  const still = useMotionTier() === "still";
  const s = zoomPane({ glide: glide && !still });
  React.useImperativeHandle(ref, () => ({ fit: moves.fit, focusOn: moves.focusOn }), [moves]);

  const keys: Record<string, () => void> = {
    "+": () => moves.zoomBy(STEP),
    "=": () => moves.zoomBy(STEP),
    "-": () => moves.zoomBy(1 / STEP),
    "0": moves.reset,
    f: moves.fit,
    F: moves.fit,
    ArrowLeft: () => moves.pan(PAN, 0),
    ArrowRight: () => moves.pan(-PAN, 0),
    ArrowUp: () => moves.pan(0, PAN),
    ArrowDown: () => moves.pan(0, -PAN),
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    // Only the pane itself: a field or a list inside keeps its own keys, the browser keeps its shortcuts.
    if (e.target !== e.currentTarget || e.ctrlKey || e.metaKey || e.altKey) {return;}
    const act = keys[e.key];
    if (!act) {return;}
    e.preventDefault();
    act();
  };

  const button = (name: keyof typeof DRAWN, act: () => void, atLimit = false) => (
    <IconButton variant="ghost" className="h-8 w-8 aria-disabled:opacity-40" label={labels[name]} onClick={act} aria-disabled={atLimit || undefined}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" {...stroke}>
        <path d={DRAWN[name]} />
      </svg>
    </IconButton>
  );

  return (
    <div className={s.root({ className })} {...props}>
      <div ref={box} role="group" aria-label={label} tabIndex={0} data-held={held} className={s.viewport()} onKeyDown={onKeyDown} {...hand}>
        <div ref={layer} data-slot="layer" className={s.layer()} style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
          <ZoomLevel.Provider value={view.zoom}>{children}</ZoomLevel.Provider>
        </div>
      </div>
      {minimap ? (
        <Minimap content={sizes.content} part={partInView(view, sizes.content, sizes.box)} className={s.minimap()} frameClassName={s.frame()} onMove={moves.centreOn}>
          {minimap === true ? null : minimap}
        </Minimap>
      ) : null}
      {controls ? (
        <div className={s.controls()}>
          {button("zoomOut", () => moves.zoomBy(1 / STEP), view.zoom <= clampZoom(0, { min, max }))}
          <output className={s.level()}>{labels.level(Math.round(view.zoom * 100))}</output>
          {button("zoomIn", () => moves.zoomBy(STEP), view.zoom >= max)}
          {button("reset", moves.reset)}
          {button("fit", moves.fit)}
        </div>
      ) : null}
    </div>
  );
}
