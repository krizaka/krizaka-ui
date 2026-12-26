"use client";

// What the gate opens on, in a file of its own: it is the only one that imports the map, and it is asked for only when a map
// is drawn (`React.lazy` in map-gate.tsx).
import { Map as LiveMap, RadiusCircle, StaticMap, useMap } from "@krizaka/ui/map";
import * as React from "react";

import { project } from "../../map/geo";
import { boundsOf, outlineOf, type ServedArea, viewOf } from "./area-view";
import type { MapGateProps } from "./map-gate";

const W = 320;
const H = 200;
/** MapLibre counts its zooms in 512 px tiles. */
const ENGINE_TILE = 1;

/** The areas drawn without an engine: what shows while the map loads, and for good without WebGL or offline. */
function AreasStill({ areas }: Readonly<{ areas: readonly ServedArea[] }>) {
  const { center, zoom } = viewOf(boundsOf(areas), W, H);
  const [cx, cy] = project(center, zoom);
  const at = (p: readonly [number, number]) => {
    const [x, y] = project(p, zoom);
    return [x - cx + W / 2, y - cy + H / 2] as const;
  };
  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full bg-surface-2">
      {areas.map((area) => (
        <path key={area.name} d={`M${outlineOf(area).map((p) => at(p).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`} className="fill-accent stroke-accent" fillOpacity={0.16} strokeWidth={1.5} />
      ))}
      {areas.map((area) => {
        const [x, y] = at(area.center);
        return <text key={area.name} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-fg stroke-surface-2 text-[11px] font-bold" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke">{area.name}</text>;
      })}
    </svg>
  );
}

/** The name of an area, written at its centre. Decorative: the map's own name lists the areas. */
function AreaName({ name, center: [lng, lat] }: Readonly<ServedArea>) {
  const { map, lib } = useMap();
  React.useEffect(() => {
    if (!map || !lib) return;
    const el = document.createElement("span");
    el.textContent = name;
    el.className = "pointer-events-none text-[11px] font-bold text-fg [text-shadow:0_0_3px_var(--kz-surface-0),0_0_3px_var(--kz-surface-0)]";
    el.setAttribute("aria-hidden", "true");
    const label = new lib.Marker({ element: el, anchor: "center" }).setLngLat([lng, lat]).addTo(map);
    return () => void label.remove();
  }, [map, lib, name, lng, lat]);
  return null;
}

/** The view fits the areas, whatever the size of the frame. */
function FitAreas({ areas }: Readonly<{ areas: readonly ServedArea[] }>) {
  const { map } = useMap();
  React.useEffect(() => {
    map?.fitBounds(boundsOf(areas), { animate: false });
  }, [map, areas]);
  return null;
}

type GateMapProps = Pick<MapGateProps, "label" | "zoom" | "places" | "areas" | "language" | "map"> & { center: NonNullable<MapGateProps["center"]> };

export default function GateMap({ label, center, zoom = 14, places, areas = [], language, map }: Readonly<GateMapProps>) {
  const className = map?.className ?? "h-full w-full";
  if (areas.length === 0) {
    return <LiveMap label={label} center={center} zoom={zoom} lang={language} fallback={<StaticMap label={label} center={center} zoom={zoom} places={places} />} {...map} className={className} />;
  }
  const view = viewOf(boundsOf(areas), W, H);
  // One name says it all, once: what the map shows, then the areas.
  const name = `${label} (${new Intl.ListFormat(language, { type: "unit" }).format(areas.map((area) => area.name))})`;
  return (
    <LiveMap label={name} center={view.center} zoom={view.zoom - ENGINE_TILE} lang={language} controls={false} fallback={<AreasStill areas={areas} />} {...map} className={className}>
      <FitAreas areas={areas} />
      {areas.map((area) => (
        <React.Fragment key={area.name}>
          <RadiusCircle center={area.center} radius={area.radiusMeters} />
          <AreaName {...area} />
        </React.Fragment>
      ))}
      {map?.children}
    </LiveMap>
  );
}
