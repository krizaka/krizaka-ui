import { useId } from "react";

import { drawingFor, type MarkCut, type MarkGeometry, type MarkLayer, type MarkShape, type MarkTheme } from "./drawing";
import { a11y, type MarkProps } from "./shared";

/** The breath of an animated mark (a loader, a splash): the whole drawing, slowly; still under prefers-reduced-motion. */
const BREATH = `
.kzmk-breath { animation: kzmk-breath 3.2s ease-in-out infinite; }
@keyframes kzmk-breath { 0%, 100% { opacity: 1; } 50% { opacity: .85; } }
@media (prefers-reduced-motion: reduce) { .kzmk-breath { animation: none; } }
`;

/** A role's colour: the attribute (the pinned theme, else light), and the `light-dark()` pair that follows the page. */
interface Paint {
  readonly colour: string;
  readonly follow?: string;
}

function painter<R extends string>(geometry: MarkGeometry<R>, theme?: MarkTheme): (role: R) => Paint {
  return (role) => {
    if (theme) {
      return { colour: geometry.palette[theme][role] };
    }
    const light = geometry.palette.light[role];
    const dark = geometry.palette.dark[role];
    return { colour: light, follow: light === dark ? undefined : `light-dark(${light}, ${dark})` };
  };
}

const shapeKey = <R extends string>(s: MarkShape<R>) => ("d" in s ? s.d : `${s.cx},${s.cy},${s.r}`);

function Shape<R extends string>({ shape, paint }: Readonly<{ shape: MarkShape<R>; paint: (role: R) => Paint }>) {
  const fill = shape.fill ? paint(shape.fill) : undefined;
  const stroke = shape.stroke ? paint(shape.stroke) : undefined;
  const follows = fill?.follow ?? stroke?.follow;
  const props = {
    fill: fill?.colour ?? "none",
    stroke: stroke?.colour,
    strokeWidth: shape.width,
    strokeLinecap: shape.cap,
    strokeLinejoin: shape.join,
    // The page's color-scheme picks the theme's colour; a renderer without light-dark() keeps the attribute (light).
    style: follows ? { fill: fill?.follow, stroke: stroke?.follow } : undefined,
  };
  return "d" in shape ? <path d={shape.d} {...props} /> : <circle cx={shape.cx} cy={shape.cy} r={shape.r} {...props} />;
}

/** The cut of a layer: everything shows, but the stroke where the strand passes over. */
function Cut({ id, cut }: Readonly<{ id: string; cut: MarkCut }>) {
  const [x, y, width, height] = cut.box;
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
      <rect x={x} y={y} width={width} height={height} fill="white" />
      <path d={cut.d} fill="none" stroke="black" strokeWidth={cut.width} />
    </mask>
  );
}

function Layer<R extends string>({ layer, cutId, paint }: Readonly<{ layer: MarkLayer<R>; cutId: string; paint: (role: R) => Paint }>) {
  return (
    <>
      {layer.cut ? <Cut id={cutId} cut={layer.cut} /> : null}
      <g transform={layer.transform} mask={layer.cut ? `url(#${cutId})` : undefined}>
        {layer.shapes.map((shape) => (
          <Shape key={shapeKey(shape)} shape={shape} paint={paint} />
        ))}
      </g>
    </>
  );
}

/**
 * A mark of the 2026-12 family, drawn from its geometry: the full drawing from 32 px, the small one below; the colours of
 * the pinned `theme`, or of the page's (`light-dark()` on the color-scheme the tokens set); a slow breath when animated.
 */
export function DrawnMark<R extends string>({ geometry, size = 32, animated = true, theme, title, className }: Readonly<MarkProps & { geometry: MarkGeometry<R> }>) {
  const uid = useId().replaceAll(/[^\w-]/g, "");
  const drawing = drawingFor(geometry, size);
  const paint = painter(geometry, theme);
  const layers = drawing.layers.map((layer, i) => <Layer key={`kzmk-${uid}-${i}`} layer={layer} cutId={`kzmk-${uid}-${i}`} paint={paint} />);
  return (
    <svg width={size} height={size} viewBox={drawing.viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...a11y(title)}>
      {animated ? (
        <>
          <style>{BREATH}</style>
          <g className="kzmk-breath">{layers}</g>
        </>
      ) : (
        layers
      )}
    </svg>
  );
}
