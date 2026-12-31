// The small plan of a ZoomPane: the content's outline (or the drawing the host gives), and the part in view framed on it.
import * as React from "react";

import type { ZoomPoint, ZoomRect, ZoomSize } from "./view";

type MinimapProps = { content: ZoomSize; part: ZoomRect; className: string; frameClassName: string; onMove: (point: ZoomPoint) => void; children?: React.ReactNode };

/** Pointer only and hidden from assistive technology: the arrows and the buttons of the pane do the same. */
export function Minimap({ content, part, className, frameClassName, onMove, children }: Readonly<MinimapProps>) {
  const plan = React.useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const at = plan.current?.getBoundingClientRect();
    if (!at?.width || !at.height) {return;}
    onMove({ x: ((e.clientX - at.left) / at.width) * content.width, y: ((e.clientY - at.top) / at.height) * content.height });
  };
  const share = (value: number, whole: number) => `${((value / (whole || 1)) * 100).toFixed(2)}%`;
  return (
    <div
      ref={plan}
      aria-hidden
      data-slot="minimap"
      className={className}
      style={{ aspectRatio: `${content.width || 1} / ${content.height || 1}` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => {
        if (e.buttons & 1) {move(e);}
      }}
    >
      {children}
      <span
        data-slot="minimap-view"
        className={frameClassName}
        style={{ left: share(part.x, content.width), top: share(part.y, content.height), width: share(part.width, content.width), height: share(part.height, content.height) }}
      />
    </div>
  );
}
