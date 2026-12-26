"use client";

// What the gate opens on, in a file of its own: it is the only one that imports the map, and it is asked for only when a map
// is drawn (`loadGateMap` in map-gate.tsx).
import { Map as LiveMap, Marker, RadiusCircle, StaticMap, useMap } from "@krizaka/ui/map";
import * as React from "react";

import { cn } from "../../cn";
import { type LngLat, project } from "../../map/geo";
import { around, type Bounds, boundsOf, outlineOf, type ServedArea, viewOf } from "./area-view";
import type { MapGateProps } from "./map-gate";

const W = 320;
const H = 200;
/** MapLibre counts its zooms in 512 px tiles. */
const ENGINE_TILE = 1;

/** An area's name, at its centre: a long one goes to the line. Decorative: the map's own name lists the areas. */
const NAME = "pointer-events-none max-w-20 text-center text-[11px] font-bold leading-tight text-fg [text-shadow:0_0_3px_var(--kz-surface-0),0_0_3px_var(--kz-surface-0)]";

/** The areas drawn without an engine: what shows while the map loads, and for good without WebGL or offline. */
function AreasStill({ areas }: Readonly<{ areas: readonly ServedArea[] }>) {
  const { center, zoom } = viewOf(boundsOf(areas), W, H);
  const [cx, cy] = project(center, zoom);
  const at = (p: readonly [number, number]) => {
    const [x, y] = project(p, zoom);
    return [x - cx + W / 2, y - cy + H / 2] as const;
  };
  return (
    <div aria-hidden className="absolute inset-0 grid justify-items-center bg-surface-2">
      {/* The drawing's own ratio, in a frame of any width: the names are placed on the circles, not on the frame. */}
      <div className="relative aspect-[16/10] h-full">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full">
          {areas.map((area) => (
            <path key={area.name} d={`M${outlineOf(area).map((p) => at(p).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`} className="fill-accent stroke-accent" fillOpacity={0.16} strokeWidth={1.5} />
          ))}
        </svg>
        {areas.map((area) => {
          const [x, y] = at(area.center);
          return <span key={area.name} className={cn(NAME, "absolute -translate-1/2")} style={{ left: `${(100 * x) / W}%`, top: `${(100 * y) / H}%` }}>{area.name}</span>;
        })}
      </div>
    </div>
  );
}

/** The same name, held by the engine at its place on the map. */
function AreaName({ name, center: [lng, lat] }: Readonly<ServedArea>) {
  const { map, lib } = useMap();
  React.useEffect(() => {
    if (!map || !lib) {
      return;
    }
    const el = document.createElement("span");
    el.textContent = name;
    el.className = NAME;
    el.setAttribute("aria-hidden", "true");
    const label = new lib.Marker({ element: el, anchor: "center" }).setLngLat([lng, lat]).addTo(map);
    return () => {
      label.remove();
    };
  }, [map, lib, name, lng, lat]);
  return null;
}

/** The view holds these bounds, whatever the size of the frame. */
function Fit({ bounds: [[west, south], [east, north]], padding = 0, maxZoom }: Readonly<{ bounds: Bounds; padding?: number; maxZoom?: number }>) {
  const { map } = useMap();
  React.useEffect(() => {
    // The engine takes an option given as `undefined` for a value: the zoom's limit is left out, never passed empty.
    map?.fitBounds([[west, south], [east, north]], { animate: false, padding, ...(maxZoom === undefined ? {} : { maxZoom }) });
  }, [map, west, south, east, north, padding, maxZoom]);
  return null;
}

/** Half a marker and its halo, so a place on the edge of the view is whole. */
const PLACE_ROOM = 24;

/** The places of the still, on the live map: several are all in view, a single one keeps the host's centre and zoom. */
function Places({ places, zoom }: Readonly<{ places: NonNullable<MapGateProps["places"]>; zoom: number }>) {
  return (
    <>
      {places.length > 1 && <Fit bounds={around(places.map((place) => place.position))} padding={PLACE_ROOM} maxZoom={zoom} />}
      {places.map((place) => <Marker key={place.position.join()} {...place} />)}
    </>
  );
}

/** The still of the places is 640 units wide; in the widest frame, 240 px high, its middle 240 are seen. */
const [STILL_W, STILL_H] = [640, 240];

/** The places without an engine: several are all in view, a single one keeps the host's centre and zoom, as on the live map. */
function PlacesStill({ label, center, zoom, places }: Readonly<{ label: string; center: LngLat; zoom: number; places: NonNullable<MapGateProps["places"]> }>) {
  const held = places.length > 1 ? viewOf(around(places.map((place) => place.position)), STILL_W - 2 * PLACE_ROOM, STILL_H - 2 * PLACE_ROOM) : { center, zoom };
  return <StaticMap label={label} center={held.center} zoom={Math.min(zoom, held.zoom)} places={places} />;
}

export type GateMapProps = Pick<MapGateProps, "label" | "zoom" | "places" | "areas" | "language" | "map"> & { center: NonNullable<MapGateProps["center"]> };

export default function GateMap({ label, center, zoom = 14, places = [], areas = [], language, map }: Readonly<GateMapProps>) {
  const className = map?.className ?? "h-full w-full";
  // The list read in place of the map: headed by the map's own name, in the page's language, unless the app gives its words.
  const labels = { places: label, ...map?.labels };
  if (areas.length === 0) {
    return (
      <LiveMap label={label} center={center} zoom={zoom} lang={language} fallback={<PlacesStill label={label} center={center} zoom={zoom} places={places} />} {...map} labels={labels} className={className}>
        <Places places={places} zoom={zoom} />
        {map?.children}
      </LiveMap>
    );
  }
  const view = viewOf(boundsOf(areas), W, H);
  // One name says it all, once: what the map shows, then the areas.
  const name = `${label} (${new Intl.ListFormat(language, { type: "unit" }).format(areas.map((area) => area.name))})`;
  return (
    <LiveMap label={name} center={view.center} zoom={view.zoom - ENGINE_TILE} lang={language} controls={false} fallback={<AreasStill areas={areas} />} {...map} labels={labels} className={className}>
      <Fit bounds={boundsOf(areas)} />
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
