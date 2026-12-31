"use client";
import { useZoomLevel, ZoomPane } from "@krizaka/ui/beta/zoom-pane";

const boxes = [
  { x: 40, y: 60, name: "Storefront", part: "Pages, search" },
  { x: 480, y: 60, name: "Orders", part: "Cart, checkout" },
  { x: 920, y: 60, name: "Payments", part: "Cards, refunds" },
  { x: 480, y: 420, name: "Stock", part: "Counts, alerts" },
  { x: 920, y: 420, name: "Delivery", part: "Labels, tracking" },
];

function Plan({ words = true }: Readonly<{ words?: boolean }>) {
  const near = useZoomLevel() >= 0.75;
  return (
    <svg viewBox="0 0 1240 620" width={words ? 1240 : "100%"} height={words ? 620 : "100%"} aria-hidden={!words} role={words ? "img" : undefined} aria-label={words ? "Five services and their links" : undefined}>
      <path d="M320 130H480M760 130H920M620 200V420M760 490H920" className="stroke-border-control" strokeWidth="4" />
      {boxes.map((b) => (
        <g key={b.name}>
          <rect x={b.x} y={b.y} width="280" height="140" rx="12" className="fill-surface-1 stroke-border-control" strokeWidth="3" />
          {words && <text x={b.x + 24} y={b.y + 62} className="fill-fg text-3xl font-semibold">{b.name}</text>}
          {words && near && <text x={b.x + 24} y={b.y + 102} className="fill-fg-secondary text-xl">{b.part}</text>}
        </g>
      ))}
    </svg>
  );
}

// Larger than its box: it opens whole, and says more once there is room.
export default function ZoomPanePlan() {
  return (
    <ZoomPane label="Plan of the shop's services" className="h-80 w-full" minimap={<Plan words={false} />}>
      <Plan />
    </ZoomPane>
  );
}
