"use client";

// A map behind a button on a phone (ADR-007 §3, §7). Until it is asked for, a phone holds one button and no map: nothing is
// drawn, no engine file, no tile, no request (krizaka-internal#7387). Under it the map opens and takes the focus. From 40 rem
// of section the frame is there at once, 300 px high at most, and the map loads when it nears the screen. A map file that cannot
// be downloaded takes nothing down: the frame goes, the button comes back and asks again. The tiles are the Krizaka CDN's: no
// third party.
import type { MapProps, StaticMapProps } from "@krizaka/ui/map";
import * as React from "react";

import { cn } from "../../cn";
import { MapGlyph } from "../../glyphs";
import { useOnDemand } from "./on-demand";

export type MapGateProps = {
  /** The map's accessible name (`Where the salon is`): the map takes the focus under this name when the button opens it. */
  label: string;
  /** Longitude, latitude. */
  center: StaticMapProps["center"];
  zoom?: number;
  /** Places drawn on the still (the map's stand-in without WebGL) and listed in its name. */
  places?: Exclude<StaticMapProps["places"], undefined>;
  /** The button's words (`Show the map`). */
  showLabel: string;
  /** More props of the live map (`brand`, `lang`, `labels`). Its `className` replaces the default `h-full w-full`: the map fills the gate's frame. */
  map?: Partial<Omit<MapProps, "label" | "center" | "zoom" | "fallback">>;
  className?: string;
};

type GateMapProps = Pick<MapGateProps, "label" | "center" | "zoom" | "places" | "map">;

/** The engine and its still live in one file, asked for only when a map is drawn. */
async function loadGateMap() {
  const { Map: Live, StaticMap } = await import("@krizaka/ui/map");
  return function GateMap({ places, map, ...place }: Readonly<GateMapProps>) {
    return <Live {...place} fallback={<StaticMap {...place} places={places} />} {...map} className={map?.className ?? "h-full w-full"} />;
  };
}

/** Rendered beside the map, so its effect runs once the map is there: the button's press leads the focus to the map, by its name. */
function LeadFocus({ to, frame }: Readonly<{ to: boolean; frame: React.RefObject<HTMLDivElement | null> }>) {
  React.useEffect(() => {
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
function useNearScreen(frame: React.RefObject<HTMLDivElement | null>, ask: () => void) {
  React.useEffect(() => {
    if (!frame.current || typeof IntersectionObserver === "undefined") {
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
  }, [frame, ask]);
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
 * The place on a map: behind one button on a phone, drawn when it nears the screen in a section of 40 rem or more. It reads the
 * width of its container, so draw it inside a `ShopSection` (or any `@container`): without one it stays behind its button.
 */
export function MapGate({ label, center, zoom = 14, places, showLabel, map, className }: Readonly<MapGateProps>) {
  const [open, setOpen] = React.useState(false);
  const { Loaded: GateMap, failed, ask } = useOnDemand<GateMapProps>(loadGateMap);
  const frame = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  useNearScreen(frame, ask);
  const shown = open && !failed;
  return (
    <div className={className} data-live={GateMap ? "" : undefined}>
      <button
        type="button"
        aria-expanded={shown}
        aria-controls={id}
        onClick={() => {
          setOpen(!shown);
          if (!GateMap) {
            ask();
          }
        }}
        className={cn("inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-semibold text-fg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", !failed && "@min-[40rem]:hidden")}
      >
        <MapGlyph aria-hidden className="h-4 w-4" />
        {showLabel}
      </button>
      <div
        ref={frame}
        id={id}
        data-map-frame
        data-open={shown ? "" : undefined}
        className={cn(
          "relative mt-3 hidden aspect-[4/3] max-h-[300px] w-full overflow-hidden rounded-xl border border-border-default bg-surface-2",
          // The frame clips what it holds, so it draws the focus ring of its map itself.
          "has-[section:focus-visible]:outline-2 has-[section:focus-visible]:outline-offset-2 has-[section:focus-visible]:outline-ring",
          !failed && "data-[open]:block @min-[40rem]:mt-0 @min-[40rem]:block @min-[40rem]:aspect-[16/9]",
        )}
      >
        {GateMap ? (
          <>
            <GateMap label={label} center={center} zoom={zoom} places={places} map={map} />
            <LeadFocus to={shown} frame={frame} />
          </>
        ) : (
          <MapOnItsWay label={label} />
        )}
      </div>
    </div>
  );
}
