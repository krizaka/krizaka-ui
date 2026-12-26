// Server-safe (the map is a client island). How to come and when (ADR-007 §3): `card` — the hours, the address and a call;
// `map` — the place on a map (on a phone behind a button), the address under it; `split` — the hours beside the map. The
// areas served are said in words first, in every variant: the map only illustrates them. Under them, the product's own check. `map` with areas is one card: the names beside a small map. The hours are the shop's own, the status is its own words: the section draws them, it never reads the clock.
import { type OpeningDay, OpeningHours, type OpeningStatus } from "@krizaka/ui/opening-hours";
import { MapGate, type MapGateProps } from "@krizaka/ui/shop/map-gate";
import * as React from "react";

import { cn } from "../../cn";
import { ShopSection } from "../frame";

export type VisitVariant = "card" | "map" | "split";

export type VisitSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** @default "card" */
  variant?: VisitVariant;
  title: React.ReactNode;
  /** One sentence under the title (`We pick your dog up at home, in these three areas.`). */
  lead?: React.ReactNode;
  hours: readonly OpeningDay[];
  /** Today's day id: its row is marked. */
  today?: string;
  status: OpeningStatus;
  /** The name of the hours list (`Hours`). */
  hoursLabel: string;
  address?: string;
  /** `tel:` target and its text; `showPhone: false` of the document leaves both out. */
  phone?: { href: string; label: string };
  /** The names of the areas served (`Saint-Henri`): a list, always drawn, so the areas read without a map. */
  areas?: readonly string[];
  /** The accessible name of that list (`Areas served`). */
  areasLabel?: string;
  /** Under the names, in every variant: the product's own check (« Is my postal code served? »). */
  areasCheck?: React.ReactNode;
  /** `map` and `split`: the place. Without it `split` draws as a `card`, and so does `map` unless it has `areas` to say. */
  map?: Omit<MapGateProps, "className">;
};

/** The areas in words: what a phone reads before, or without, the map. */
function Areas({ areas, label }: Readonly<{ areas: readonly string[]; label?: string }>) {
  if (areas.length === 0) {
    return null;
  }
  return (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-2 p-0">
      {areas.map((name) => (
        <li key={name} className="rounded-full bg-accent-soft px-3 py-1 text-[15px] font-semibold leading-snug text-fg-accent">{name}</li>
      ))}
    </ul>
  );
}

/** Where and when: hours, address, call, and the place on a map. */
export function VisitSection({ variant = "card", title, lead, hours, today, status, hoursLabel, address, phone, areas = [], areasLabel, areasCheck, map: place, className, ...props }: Readonly<VisitSectionProps>) {
  // Nothing to draw on it: no map, and the section says the rest.
  const map = place && (place.places?.length || place.areas?.length) ? place : undefined;
  const places = (
    <>
      <Areas areas={areas} label={areasLabel} />
      {areasCheck}
    </>
  );
  const details = (address || phone) && (
    <div className="flex flex-col gap-2 text-sm text-fg-secondary">
      {address && <p className="m-0">{address}</p>}
      {phone && (
        <p className="m-0">
          <a href={phone.href} className="font-semibold text-fg-accent underline">{phone.label}</a>
        </p>
      )}
    </div>
  );
  const opening = <OpeningHours label={hoursLabel} days={hours} today={today} status={status} />;
  const drawn: VisitVariant = map || (variant === "map" && areas.length > 0) ? variant : "card";
  return (
    <ShopSection title={title} lead={lead} className={className} data-variant={drawn} {...props}>
      {drawn === "card" && (
        <div className="grid max-w-xl gap-3">
          {places}
          {opening}
          {details}
        </div>
      )}
      {drawn === "map" && areas.length === 0 && (
        <div className="grid gap-3">
          {places}
          <MapGate {...map!} />
          {details}
        </div>
      )}
      {drawn === "map" && areas.length > 0 && (
        <div className={cn("grid gap-4 rounded-xl border border-border-default bg-surface-1 p-4 shadow-raised @min-[40rem]:gap-6 @min-[40rem]:p-5", map && "@min-[40rem]:grid-cols-[minmax(0,1fr)_19rem] @min-[40rem]:items-start")}>
          <div className="grid gap-4">
            {places}
            {details}
          </div>
          {map && <MapGate {...map} />}
        </div>
      )}
      {drawn === "split" && (
        <div className="grid items-start gap-4 @min-[40rem]:grid-cols-[minmax(0,1fr)_20rem] @min-[40rem]:gap-6">
          <div className="grid gap-3">
            {places}
            {opening}
            {details}
          </div>
          <MapGate {...map!} />
        </div>
      )}
    </ShopSection>
  );
}
