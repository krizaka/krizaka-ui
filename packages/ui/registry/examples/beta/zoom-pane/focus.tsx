"use client";
import { ZoomPane, type ZoomPaneHandle } from "@krizaka/ui/beta/zoom-pane";
import { Button } from "@krizaka/ui/button";
import * as React from "react";

const rooms = [
  { name: "Reception", x: 0, y: 0, width: 400, height: 300 },
  { name: "Workshop", x: 420, y: 0, width: 700, height: 300 },
  { name: "Storage", x: 0, y: 320, width: 1120, height: 240 },
];

// A choice outside the pane goes to its part of the drawing.
export default function ZoomPaneFocus() {
  const pane = React.useRef<ZoomPaneHandle>(null);
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {rooms.map((room) => (
          <Button key={room.name} size="sm" variant="outline" onClick={() => pane.current?.focusOn(room)}>{room.name}</Button>
        ))}
        <Button size="sm" variant="ghost" onClick={() => pane.current?.fit()}>Whole floor</Button>
      </div>
      <ZoomPane ref={pane} label="Floor plan" className="h-72 w-full">
        <div className="relative h-[560px] w-[1120px]">
          {rooms.map(({ name, x, y, width, height }) => (
            <p key={name} className="absolute m-0 grid place-items-center rounded-md border-2 border-border-control bg-surface-1 text-2xl font-semibold text-fg" style={{ left: x, top: y, width, height }}>{name}</p>
          ))}
        </div>
      </ZoomPane>
    </div>
  );
}
