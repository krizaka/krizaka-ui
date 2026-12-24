/**
 * The drawing of a mark of the 2026-12 family (krizaka-internal#3845, #7459), the one description the web marks
 * (`DrawnMark`) and the native ones (`NativeDrawnMark`) both draw: the shapes of its chosen SVG, in order, each painted
 * by a role of its palette (`deep`, `eye`), the palette in light and in dark, and a small drawing for 16–24 px.
 * The chosen SVGs are kept beside the code (`official/`); marks.test.tsx holds each drawing to its file.
 */

/** The two themes a mark is drawn for. */
export const MARK_THEMES = ["light", "dark"] as const;
export type MarkTheme = (typeof MARK_THEMES)[number];

interface Stroke<R extends string> {
  readonly fill?: R;
  readonly stroke?: R;
  /** The stroke's width (1 when the SVG gives none). */
  readonly width?: number;
  readonly cap?: "round";
  readonly join?: "round";
}

/** One shape of a drawing: a path (it has a `d`), or a circle. */
export type MarkShape<R extends string> =
  | (Stroke<R> & { readonly d: string })
  | (Stroke<R> & { readonly cx: number; readonly cy: number; readonly r: number });

/** Where a strand crosses over the shapes under it: the shapes are cut along this stroke (an SVG mask). */
export interface MarkCut {
  readonly d: string;
  readonly width: number;
  /** The mask's box: x, y, width, height. */
  readonly box: readonly [number, number, number, number];
}

/** A group of shapes, under one transform and, at most, one cut. */
export interface MarkLayer<R extends string> {
  readonly transform?: string;
  readonly cut?: MarkCut;
  readonly shapes: readonly MarkShape<R>[];
}

export interface MarkDrawing<R extends string> {
  readonly viewBox: string;
  readonly layers: readonly MarkLayer<R>[];
}

/** A mark: its full drawing, its small drawing, and the colour of each role in light and in dark. */
export interface MarkGeometry<R extends string = string> {
  readonly full: MarkDrawing<R>;
  readonly small: MarkDrawing<R>;
  readonly palette: Readonly<Record<MarkTheme, Readonly<Record<R, string>>>>;
}

/** Below this size the small drawing is drawn (the founder's sheet: 16 and 24 px small, 32 and 64 px full). */
// @fixed: the size where the chosen set switches drawings, from its small-sizes sheet (krizaka-internal#3845)
export const SMALL_BELOW = 32;

/** The drawing for a size. */
export function drawingFor<R extends string>(geometry: MarkGeometry<R>, size: number): MarkDrawing<R> {
  return size < SMALL_BELOW ? geometry.small : geometry.full;
}
