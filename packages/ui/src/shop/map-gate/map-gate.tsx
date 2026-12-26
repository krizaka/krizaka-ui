"use client";

// A map behind a button on a phone (ADR-007 §3, §7). Until it is asked for, a phone holds one button and no map: nothing is
// drawn, no engine file, no tile, no request (krizaka-internal#7387). Under it the map opens and takes the focus. From 40 rem
// of section the frame is there at once, 320 × 240 px at most, and the map loads when it nears the screen: it shows the areas
// served, drawn and named (krizaka-internal#8240), not the city. A map file that cannot be downloaded takes nothing down: the
// frame goes, the button comes back and asks again. The tiles are the Krizaka CDN's: no third party.
import type { MapProps, StaticMapProps } from "@krizaka/ui/map";
import * as React from "react";

import { cn } from "../../cn";
import { MapGlyph } from "../../glyphs";
import { useOnDemand } from "../on-demand";
import type { ServedArea } from "./area-view";
import type { GateMapProps } from "./gate-map";

export type MapGateProps = {
  /** The map's accessible name (`Where the salon is`): the map takes the focus under this name when the button opens it. */
  label: string;
  /** Longitude, latitude. @default the first place; with `areas` the view is fitted to them */
  center?: StaticMapProps["center"];
  /** @default 14; with `areas` the view is fitted to them */
  zoom?: number;
  /** Places drawn on the map and on its still (the stand-in without WebGL): several are all in view. With `areas`, the areas are drawn instead. */
  places?: Exclude<StaticMapProps["places"], undefined>;
  /**
   * The areas the shop serves: each a circle on the ground, filled and named, the view fitted to them all. The map's
   * accessible name lists them.
   */
  areas?: readonly ServedArea[];
  /** The language of the place names on the map (`fr`): the page's. @default "en" */
  language?: string;
  /** One line under the map (« Approximate outlines »). */
  caption?: React.ReactNode;
  /** The button's words (`Show the map`). */
  showLabel: string;
  /** More props of the live map (`brand`, `labels`: without its `places`, the list read in place of the map is headed by `label`). Its `className` replaces the default `h-full w-full`: the map fills the gate's frame. */
  map?: Partial<Omit<MapProps, "label" | "center" | "zoom" | "fallback">>;
  className?: string;
};

/** The engine, its still and the areas drawn on it live in a file of their own, asked for only when a map is drawn. */
const loadGateMap = async () => (await import("./gate-map")).default;

/**
 * Rendered beside the map, so its effect runs once the map is there: the button's press leads the focus to the map, by its name.
 * In the step that draws the map, before the screen shows it: put off to a later task, a key pressed in between went to the button.
 */
function LeadFocus({ to, frame }: Readonly<{ to: boolean; frame: React.RefObject<HTMLDivElement | null> }>) {
  React.useLayoutEffect(() => {
    if (to) {
      frame.current?.querySelector<HTMLElement>("section")?.focus();
    }
  }, [to, frame]);
  return null;
}

/**
 * Asks for the map once its frame nears the screen. The frame is `display: none` in a narrow section until it is opened, so it is
 * never « seen » there: one CSS rule decides, by the section's own width, and the server draws the same thing.
 */
function useNearScreen(frame: React.RefObject<HTMLDivElement | null>, ask: () => void, drawn: boolean) {
  React.useEffect(() => {
    if (!drawn || !frame.current || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }
      ask();
      observer.disconnect();
    }, { rootMargin: "50% 0px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [frame, ask, drawn]);
}

/** What the frame says while the map's file is on its way: what the map shows, never an empty box. */
function MapOnItsWay({ label }: Readonly<{ label: string }>) {
  return (
    <p aria-hidden className="absolute inset-0 m-0 flex items-center justify-center gap-2 px-4 text-center text-sm text-fg-secondary">
      <MapGlyph className="h-4 w-4 shrink-0" />
      {label}
    </p>
  );
}

/**
 * The place, or the areas served, on a small map: behind one button on a phone, drawn when it nears the screen in a section
 * of 40 rem or more. With no place and no area there is nothing to draw, and nothing is rendered. It reads the width of its
 * container, so draw it inside a `ShopSection` (or any `@container`): without one it stays behind its button.
 */
export function MapGate({ label, center, zoom, places = [], areas = [], language, caption, showLabel, map, className }: Readonly<MapGateProps>) {
  const [open, setOpen] = React.useState(false);
  const { Loaded: GateMap, failed, ask } = useOnDemand<GateMapProps>(loadGateMap);
  const frame = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const at = center ?? places[0]?.position ?? areas[0]?.center;
  const drawn = places.length + areas.length > 0 && at !== undefined;
  useNearScreen(frame, ask, drawn);
  if (!drawn) {
    return null;
  }
  const shown = open && !failed;
  return (
    <div className={className} data-live={GateMap ? "" : undefined}>
      <button
        type="button"
        aria-expanded={shown}
        aria-controls={id}
        onClick={() => {
          setOpen(!shown);
          ask();
        }}
        className={cn("inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-semibold text-fg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", !failed && "@min-[40rem]:hidden")}
      >
        <MapGlyph aria-hidden className="h-4 w-4" />
        {showLabel}
      </button>
      <div id={id} data-open={shown ? "" : undefined} className={cn("hidden", !failed && "data-[open]:block @min-[40rem]:block")}>
        <div
          ref={frame}
          data-map-frame=""
          className={cn(
            "relative aspect-[16/10] max-h-60 w-full overflow-hidden rounded-md border border-border-default bg-surface-2 @min-[40rem]:max-w-80",
            // The frame clips what it holds, so it draws the focus ring of its map itself, and its edge is the only one.
            "[&_section]:rounded-none [&_section]:border-0 [&_section]:outline-none has-[section:focus-visible]:outline-2 has-[section:focus-visible]:outline-offset-2 has-[section:focus-visible]:outline-ring",
          )}
        >
          {GateMap ? (
            <>
              <GateMap label={label} center={at} zoom={zoom} places={places} areas={areas} language={language} map={map} />
              <LeadFocus to={shown} frame={frame} />
            </>
          ) : (
            <MapOnItsWay label={label} />
          )}
        </div>
        {caption && <p className="m-0 mt-1.5 text-[13px] leading-normal text-fg-muted">{caption}</p>}
      </div>
    </div>
  );
}
