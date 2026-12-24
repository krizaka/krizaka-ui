import React from "react";
import { View } from "react-native";
import Svg, { Circle, Defs, G as Group, Mask, Path, Rect } from "react-native-svg";

import { drawingFor, type MarkCut, type MarkGeometry, type MarkShape } from "../marks/drawing";
import { markA11y, type NativeMarkProps, useMarkBreath } from "./mark-motion";
import { useSvgId, useTheme } from "./theme";

const shapeKey = <R extends string>(s: MarkShape<R>) => ("d" in s ? s.d : `${s.cx},${s.cy},${s.r}`);

function Shape<R extends string>({ shape, palette }: Readonly<{ shape: MarkShape<R>; palette: Readonly<Record<R, string>> }>) {
  const paint = {
    fill: shape.fill ? palette[shape.fill] : "none",
    stroke: shape.stroke ? palette[shape.stroke] : undefined,
    strokeWidth: shape.width,
    strokeLinecap: shape.cap,
    strokeLinejoin: shape.join,
  };
  return "d" in shape ? <Path d={shape.d} {...paint} /> : <Circle cx={shape.cx} cy={shape.cy} r={shape.r} {...paint} />;
}

/** The cut of a layer: everything shows, but the stroke where the strand passes over. */
function Cut({ id, cut }: Readonly<{ id: string; cut: MarkCut }>) {
  const [x, y, width, height] = cut.box;
  return (
    <Defs>
      <Mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
        <Rect x={x} y={y} width={width} height={height} fill="white" />
        <Path d={cut.d} fill="none" stroke="black" strokeWidth={cut.width} />
      </Mask>
    </Defs>
  );
}

/**
 * A mark of the 2026-12 family for React Native — the geometry of the web mark (`marks/*-geometry.ts`), drawn with
 * react-native-svg: the full drawing from 32 pt, the small one below, in the colours of the theme (or the pinned
 * `theme`), breathing when animated.
 */
export function NativeDrawnMark<R extends string>({ geometry, size = 48, animated = true, title, theme }: Readonly<NativeMarkProps & { geometry: MarkGeometry<R> }>) {
  const { scheme } = useTheme();
  const { Animated, breathStyle } = useMarkBreath(animated);
  const id = useSvgId("kzmk");
  const drawing = drawingFor(geometry, size);
  const palette = geometry.palette[theme ?? scheme];
  return (
    <View style={{ width: size, height: size }} {...markA11y(title)}>
      <Animated.View style={[{ width: size, height: size }, breathStyle]}>
        <Svg width={size} height={size} viewBox={drawing.viewBox}>
          {drawing.layers.map((layer, i) => (
            <React.Fragment key={`${id}-${i}`}>
              {layer.cut ? <Cut id={`${id}-${i}`} cut={layer.cut} /> : null}
              <Group transform={layer.transform} mask={layer.cut ? `url(#${id}-${i})` : undefined}>
                {layer.shapes.map((shape) => (
                  <Shape key={shapeKey(shape)} shape={shape} palette={palette} />
                ))}
              </Group>
            </React.Fragment>
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}
