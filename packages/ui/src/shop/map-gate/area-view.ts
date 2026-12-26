// Plain geometry of the served areas: the view that holds them all, and nothing of the city around.
import { circlePolygon, type LngLat, project } from "../../map/geo";

/** An area the shop serves: a name, and a circle on the ground. */
export type ServedArea = { name: string; center: LngLat; radiusMeters: number };

/** What the areas leave free around them, as a share of their own width and height (a tenth on each side). */
const MARGIN = 0.1;

/** The outline of an area, as positions. */
export const outlineOf = (area: ServedArea) => circlePolygon(area.center, area.radiusMeters).geometry.coordinates[0]! as [number, number][];

/** The rectangle that holds every area with its margin: south-west, north-east. */
export function boundsOf(areas: readonly ServedArea[]): [[number, number], [number, number]] {
  const points = areas.flatMap(outlineOf);
  const [lngs, lats] = [points.map((p) => p[0]), points.map((p) => p[1])];
  const [west, east, south, north] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const [dx, dy] = [(east - west) * MARGIN, (north - south) * MARGIN];
  return [[west - dx, south - dy], [east + dx, north + dy]];
}

/** The view that shows these bounds in a box: its centre, and its zoom counted in 256 px tiles (`project`). */
export function viewOf([[west, south], [east, north]]: ReturnType<typeof boundsOf>, width: number, height: number): { center: [number, number]; zoom: number } {
  const [[x1, y1], [x2, y2]] = [project([west, north], 0), project([east, south], 0)];
  return { center: [(west + east) / 2, (south + north) / 2], zoom: Math.log2(Math.min(width / (x2 - x1), height / (y2 - y1))) };
}
