// A view laid out in rows, one row per layer (people, apps, services, data…), for a host that has the elements and their links
// but no layout: a cockpit reading a model, a level computed from the code. Pure geometry, the same input gives the same view;
// `layoutViews` of @krizaka/architecture stays the layout of a published drawing.
import type { ArchEdge, ArchNode, ArchView, Point } from "@krizaka/architecture";

/* The sizes, in the view's pixels. */
const ROW = {
  /** An element's box: its least width, then what a title asks for, by character (bold, at the size the diagram draws it). */
  width: 230,
  character: 11.2,
  inside: 24,
  height: 112,
  /** The room between two boxes, and between two lines of one layer. */
  gap: 28,
  /** The layer's frame: its side padding, and the room its name takes above the boxes. */
  pad: 20,
  head: 46,
  /** The room between two layers: the links travel in it. */
  between: 64,
  /** How far a link bends out of a box, and how wide its ends spread along one side. */
  bend: 44,
  spread: 0.6,
} as const;

/** How many boxes a line of a layer holds before it wraps. */
const COLUMNS = 5;

export interface LayerItem {
  id: string;
  title: string;
  technology?: string | null;
  description?: string | null;
  /** One of the shapes the diagram draws (`person`, `browser`, `mobile`, `storage`, `queue`, `component`). @default "rectangle" */
  shape?: string;
  /** `external` is drawn as outside the system. @default "container" */
  kind?: string;
}

export interface Layer {
  id: string;
  title: string;
  items: readonly LayerItem[];
}

export interface LayerLink {
  source: string;
  target: string;
  label?: string | null;
}

export interface LayerViewInput {
  id: string;
  title: string;
  /** From top to bottom; a layer with no element is left out, and an id met twice keeps its first place. */
  layers: readonly Layer[];
  /** A link whose end is not in a layer is left out, and so is a link from an element to itself. */
  links: readonly LayerLink[];
  /** The boxes on one line of a layer. @default 5 */
  columns?: number;
}

const spanOf = (count: number, size: number) => count * size + (count - 1) * ROW.gap;

/** One width for every box, so the columns line up: the longest title fits in it. */
const boxWidthOf = (layers: readonly Layer[]) =>
  Math.ceil(Math.max(ROW.width, ...layers.flatMap((l) => l.items).map((i) => i.title.length * ROW.character + ROW.inside)));

const elementOf = (item: LayerItem, layer: string, x: number, y: number, width: number): ArchNode => ({
  id: item.id,
  parent: layer,
  kind: item.kind ?? "container",
  shape: item.shape ?? "rectangle",
  title: item.title,
  technology: item.technology ?? null,
  description: item.description ?? null,
  compound: false,
  x,
  y,
  width,
  height: ROW.height,
});

/** One layer: its frame, then its boxes, each line centred in it. */
function rowOf(layer: Layer, top: number, box: number, width: number, columns: number): ArchNode[] {
  const lines = Math.ceil(layer.items.length / columns);
  const frame: ArchNode = {
    id: `layer:${layer.id}`, parent: null, kind: "layer", shape: "rectangle", title: layer.title, technology: null, description: null,
    compound: true, x: 0, y: top, width, height: ROW.head + spanOf(lines, ROW.height) + ROW.pad,
  };
  const boxes = layer.items.map((item, i) => {
    const line = Math.floor(i / columns);
    const onLine = Math.min(columns, layer.items.length - line * columns);
    const left = (width - spanOf(onLine, box)) / 2;
    return elementOf(item, frame.id, left + (i % columns) * (box + ROW.gap), top + ROW.head + line * (ROW.height + ROW.gap), box);
  });
  return [frame, ...boxes];
}

/** Where a link leaves or reaches a side: the ends of one side are spread along it, in the order of their links. */
function portOf(node: ArchNode, place: number, count: number): number {
  const room = node.width * ROW.spread;
  return Math.round(node.x + (node.width - room) / 2 + (room * (place + 1)) / (count + 1));
}

/** A link's curve: down to a lower box, up to a higher one, and under the line between two boxes of it. */
function curveOf(from: ArchNode, to: ArchNode, x1: number, x2: number): Point[] {
  const up = to.y < from.y;
  const level = to.y === from.y;
  const y1 = up ? from.y : from.y + from.height;
  const y2 = up || level ? to.y + to.height : to.y;
  const out = up ? -ROW.bend : ROW.bend;
  const into = up || level ? ROW.bend : -ROW.bend;
  return [[x1, y1], [x1, y1 + out], [x2, y2 + into], [x2, y2]];
}

function edgesOf(links: readonly LayerLink[], nodes: ReadonlyMap<string, ArchNode>): ArchEdge[] {
  const drawn = links.filter((l) => l.source !== l.target && nodes.has(l.source) && nodes.has(l.target));
  const ends = new Map<string, number>();
  for (const id of drawn.flatMap((l) => [l.source, l.target])) {
    ends.set(id, (ends.get(id) ?? 0) + 1);
  }
  const taken = new Map<string, number>();
  const port = (node: ArchNode) => {
    const place = taken.get(node.id) ?? 0;
    taken.set(node.id, place + 1);
    return portOf(node, place, ends.get(node.id) ?? 1);
  };
  return drawn.map((link, i) => {
    const from = nodes.get(link.source)!;
    const to = nodes.get(link.target)!;
    return { id: `link-${i}`, source: link.source, target: link.target, label: link.label ?? null, points: curveOf(from, to, port(from), port(to)), labelBBox: null, step: null, back: false };
  });
}

/** An element is drawn once: the links and the selection name it by its id. */
function oncePerId(layers: readonly Layer[]): Layer[] {
  const seen = new Set<string>();
  const first = ({ id }: LayerItem) => !seen.has(id) && seen.add(id);
  return layers.map((layer) => ({ ...layer, items: layer.items.filter(first) }));
}

/**
 * A view with one row per layer, to pass to `ArchitectureDiagram`. The links carry their label for the text version only: on the
 * drawing, many short links between rows leave no room for words.
 */
export function layerView({ id, title, layers, links, columns = COLUMNS }: LayerViewInput): ArchView {
  const filled = oncePerId(layers).filter((l) => l.items.length > 0);
  const widest = Math.min(columns, Math.max(1, ...filled.map((l) => l.items.length)));
  const box = boxWidthOf(filled);
  const width = spanOf(widest, box) + 2 * ROW.pad;
  const nodes: ArchNode[] = [];
  let top = 0;
  for (const layer of filled) {
    const row = rowOf(layer, top, box, width, columns);
    nodes.push(...row);
    top += row[0]!.height + ROW.between;
  }
  const elements = new Map(nodes.filter((n) => !n.compound).map((n) => [n.id, n]));
  return { id, title, dynamic: false, bounds: { x: 0, y: 0, width, height: Math.max(0, top - ROW.between) }, nodes, edges: edgesOf(links, elements) };
}
