"use client";

// A map behind a button on a phone (ADR-007 §3, §7). Until it is asked for, a phone holds one button and no map: nothing is
// drawn, no engine file, no tile, no request (krizaka-internal#7387). Under it the map opens and takes the focus. From 40 rem
// of section the frame is there at once, 300 px high at most, and the map loads when it nears the screen. The tiles are the
// Krizaka CDN's: no third party.
import type { MapProps, StaticMapProps } from "@krizaka/ui/map";
import * as React from "react";

import { MapGlyph } from "../../glyphs";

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

// The engine and its still live in one file, asked for only when a map is drawn.
const LiveMap = React.lazy(async () => {
  const { Map: Live, StaticMap } = await import("@krizaka/ui/map");
  return {
    default: function GateMap({ places, map, ...place }: Readonly<Pick<MapGateProps, "label" | "center" | "zoom" | "places" | "map">>) {
      return <Live {...place} fallback={<StaticMap {...place} places={places} />} {...map} className={map?.className ?? "h-full w-full"} />;
    },
  };
});

/** Rendered beside the map, so its effect runs once the map is there: the button's press leads the focus to the map, by its name. */
function LeadFocus({ to, frame }: Readonly<{ to: boolean; frame: React.RefObject<HTMLDivElement | null> }>) {
  React.useEffect(() => {
    if (to) {
      frame.current?.querySelector<HTMLElement>("section")?.focus();
    }
  }, [to, frame]);
  return null;
}

/** The place on a map: behind one button on a phone, drawn when it nears the screen in a section of 40 rem or more. */
export function MapGate({ label, center, zoom = 14, places, showLabel, map, className }: Readonly<MapGateProps>) {
  const [open, setOpen] = React.useState(false);
  const [wanted, setWanted] = React.useState(false);
  const frame = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  // The frame is `display: none` in a narrow section until it is opened, so it is never « seen » there: one CSS rule decides,
  // by the section's own width, and the server draws the same thing.
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }
      setWanted(true);
      observer.disconnect();
    }, { rootMargin: "50% 0px" });
    if (frame.current) {
      observer.observe(frame.current);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <div className={className} data-live={wanted ? "" : undefined}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen((was) => !was);
          setWanted(true);
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-semibold text-fg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @min-[40rem]:hidden"
      >
        <MapGlyph aria-hidden className="h-4 w-4" />
        {showLabel}
      </button>
      <div
        ref={frame}
        id={id}
        data-map-frame
        data-open={open ? "" : undefined}
        className="relative mt-3 hidden aspect-[4/3] max-h-[300px] w-full overflow-hidden rounded-xl border border-border-default bg-surface-2 data-[open]:block @min-[40rem]:mt-0 @min-[40rem]:block @min-[40rem]:aspect-[16/9]"
      >
        {wanted && (
          <React.Suspense fallback={null}>
            <LiveMap label={label} center={center} zoom={zoom} places={places} map={map} />
            <LeadFocus to={open} frame={frame} />
          </React.Suspense>
        )}
      </div>
    </div>
  );
}
