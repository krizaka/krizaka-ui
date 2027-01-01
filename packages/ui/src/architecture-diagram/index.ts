/** @krizaka/ui/architecture-diagram — `ArchitectureDiagram`: one laid-out C4 view on the plate, with its text version, selectable through `onSelect`; `layerView`: a view in rows by layer. Server-safe. */
export { ArchitectureDiagram, type ArchitectureDiagramProps, type ArchitectureDiagramWords, type ArchTone, safeHref } from "./architecture-diagram";
export { type Layer, type LayerItem, type LayerLink, layerView, type LayerViewInput } from "./layer-view";
export type { ArchEdge, ArchNode, ArchView, Box, Point } from "@krizaka/architecture";
