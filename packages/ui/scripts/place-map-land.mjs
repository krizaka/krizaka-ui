// WHAT  The land that `@krizaka/ui/beta/place-map` draws: one SVG path, from western Canada to western Europe.
// WHY   A still picture needs no engine, no tile and no request: the outline is part of the page.
// HOW   node packages/ui/scripts/place-map-land.mjs   (writes src/beta/place-map/land.ts)
//       Source: packages/charts/src/geo/world-110m.json, Natural Earth 1:110m (public domain), its countries merged.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const charts = new URL("../../charts/", import.meta.url);
const { merge } = createRequire(new URL("package.json", charts))("topojson-client");
const topology = JSON.parse(readFileSync(new URL("src/geo/world-110m.json", charts), "utf8"));

/** The frame, in Web Mercator: its west edge, its north edge, the width of the whole world in its own units, its size. */
const FRAME = { west: -128, north: 65, world: 2400, width: 1000, height: 420 };
/** What is drawn past the frame, so that a cut coast never shows its cut. */
const MARGIN = 20;

const mercator = (lat) => 0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);
const top = mercator(FRAME.north);
const place = ([lng, lat]) => [((lng - FRAME.west) / 360) * FRAME.world, (mercator(Math.max(-85, Math.min(85, lat))) - top) * FRAME.world];

const edges = [
  { axis: 0, at: -MARGIN, keep: (v, at) => v >= at },
  { axis: 0, at: FRAME.width + MARGIN, keep: (v, at) => v <= at },
  { axis: 1, at: -MARGIN, keep: (v, at) => v >= at },
  { axis: 1, at: FRAME.height + MARGIN, keep: (v, at) => v <= at },
];
/** One edge of the frame cuts a ring (Sutherland–Hodgman). */
function cut(ring, { axis, at, keep }) {
  return ring.flatMap((point, i) => {
    const before = ring.at(i - 1);
    const t = (at - before[axis]) / (point[axis] - before[axis]);
    const crossing = keep(before[axis], at) === keep(point[axis], at) ? [] : [before.map((v, k) => v + (point[k] - v) * t)];
    return keep(point[axis], at) ? [...crossing, point] : crossing;
  });
}
const rounded = (ring) => ring.map((point) => point.map(Math.round)).filter(([x, y], i, all) => x !== all.at(i - 1)[0] || y !== all.at(i - 1)[1]);

const land = merge(topology, topology.objects.countries.geometries)
  .coordinates.flat()
  .map((ring) => rounded(edges.reduce((kept, edge) => cut(kept, edge), ring.slice(0, -1).map(place))))
  .filter((ring) => ring.length > 2)
  .map((ring) => `M${ring.map((point) => point.join(" ")).join("L")}Z`)
  .join("");

writeFileSync(
  new URL("../src/beta/place-map/land.ts", import.meta.url),
  `// Written by scripts/place-map-land.mjs: do not edit. Natural Earth 1:110m, public domain.\n/** What the picture covers: its west and north edges in degrees, the width of the whole world in its units, its size. */\nexport const FRAME = { west: ${FRAME.west}, north: ${FRAME.north}, world: ${FRAME.world}, width: ${FRAME.width}, height: ${FRAME.height} } as const;\n/** The outline of the land inside that frame. */\nexport const LAND =\n  "${land}";\n`,
);
