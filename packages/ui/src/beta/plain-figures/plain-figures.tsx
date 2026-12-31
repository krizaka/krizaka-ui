// Server-safe. Two small figures of a method page: what fades and what stays, and who stands on each side. Lists of real
// words; the drawing is CSS, still under reduced motion.
import type * as React from "react";

import { cn } from "../../cn";

export interface Notice {
  /** A stable key. */
  id: string;
  text: string;
  /** This one stays, with what became of it (“Taken”). The others fade. */
  kept?: string;
}
export interface FadingNoticesProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** The messages, in the order they came; the kept one is the alert. */
  notices: readonly Notice[];
}
/** Notices that fade once seen, and the one that stays until someone takes it. */
export function FadingNotices({ notices, className, ...props }: Readonly<FadingNoticesProps>) {
  return (
    <ul className={cn("kz-notices", className)} data-reveal="" {...props}>
      {notices.map(({ id, text, kept }, i) => (
        <li key={id} data-kept={kept ? "" : undefined} style={{ "--n": i } as React.CSSProperties}>
          {text}
          {kept && <em>{kept}</em>}
        </li>
      ))}
    </ul>
  );
}

export interface MapPlace {
  title: string;
  text: string;
}
export interface PlaceMapProps extends Omit<React.ComponentProps<"ol">, "children"> {
  /** Three places, in the order the work goes: before, the middle one that puts it in order, after. */
  places: readonly [before: MapPlace, middle: MapPlace, after: MapPlace];
  /** What the middle one relies on. */
  helpers?: readonly string[];
}
/** Who stands before, in the middle and after, with what travels between them. */
export function PlaceMap({ places, helpers, className, ...props }: Readonly<PlaceMapProps>) {
  return (
    <ol className={cn("kz-place-map", className)} {...props}>
      {places.map(({ title, text }, i) => (
        <li key={title} data-middle={i === 1 ? "" : undefined}>
          <div className="kz-place">
            <strong>{title}</strong>
            <span>{text}</span>
          </div>
          {i === 1 && helpers && (
            <ul className="kz-place-helpers">
              {helpers.map((helper) => (
                <li key={helper}>{helper}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
