// Client (the marked place). A drawn map beside the list of its places. The outline is part of the page: no engine, no
// tile, no request. The list says everything the map shows, so the map is not read aloud.
import * as React from "react";

import { cn } from "../../cn";
import { type LngLat, project } from "../../map/geo";
import { useInView } from "../../media";
import { FRAME, LAND } from "./land";

export interface MapPlace {
  /** A stable key. */
  id: string;
  /** The place's name, in the list and beside its pin. */
  name: string;
  /** `planned`: decided, a full pin. `later`: only possible, a hollow pin. */
  stage: "planned" | "later";
  /** The stage in the reader's words (“Planned place”): never told by the pin alone. */
  status: string;
  /** One or two sentences under the name. */
  detail?: React.ReactNode;
  /** Longitude, latitude. The picture goes from western Canada to western Europe; a place outside it stays in the list. */
  position: LngLat;
  /** The side of the pin its name is on. Default `right`. */
  nameSide?: "left" | "right";
}

export interface PlaceMapProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** The places, in the order of the list. The first one is marked at the start. */
  places: readonly MapPlace[];
}

const ZOOM = Math.log2(FRAME.world / 256);
const [WEST, NORTH] = project([FRAME.west, FRAME.north], ZOOM);

/** Where a pin stands, in percent of the picture; null outside it. */
function pinAt(position: LngLat): { left: string; top: string } | null {
  const [x, y] = project(position, ZOOM);
  const left = (x - WEST) / FRAME.width;
  const top = (y - NORTH) / FRAME.height;
  return left < 0 || left > 1 || top < 0 || top > 1 ? null : { left: `${(left * 100).toFixed(2)}%`, top: `${(top * 100).toFixed(2)}%` };
}

/** A drawn map and the list of its places: pointing at a place marks its pin, and the reverse. */
export function PlaceMap({ places, className, onPointerOver, ...props }: Readonly<PlaceMapProps>) {
  const root = React.useRef<HTMLDivElement>(null);
  const [seen, setSeen] = React.useState(false);
  const [marked, setMarked] = React.useState(places[0]?.id);
  useInView(root, (visible) => visible && setSeen(true), !seen);
  // One listener for the pins and the lines. A finger's tap is also a pointer that comes over.
  const mark = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerOver?.(event);
    const place = (event.target as Element).closest<HTMLElement>("[data-place]")?.dataset.place;
    if (place) {
      setMarked(place);
    }
  };
  const markOf = (id: string) => (id === marked ? "" : undefined);
  return (
    <div ref={root} className={cn("kz-where", className)} data-seen={seen ? "" : undefined} onPointerOver={mark} {...props}>
      <div className="kz-where-map" aria-hidden="true">
        <svg viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}>
          <path d={LAND} />
        </svg>
        {places.map(({ id, name, stage, position, nameSide = "right" }) => {
          const at = pinAt(position);
          return (
            at && (
              <span key={id} className="kz-where-pin" data-place={id} data-stage={stage} data-side={nameSide} data-marked={markOf(id)} style={at}>
                {name}
              </span>
            )
          );
        })}
      </div>
      <ul>
        {places.map(({ id, name, stage, status, detail }) => (
          <li key={id} data-place={id} data-stage={stage} data-marked={markOf(id)}>
            <strong>{name}</strong> <span className="kz-where-status">{status}</span>
            {detail && <p>{detail}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
