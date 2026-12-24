import React from "react";

import { VERIKORA } from "../marks/verikora-geometry";
import { NativeDrawnMark } from "./drawn-mark";
import type { NativeMarkProps } from "./mark-motion";

/** The Verikora mark for React Native: the V with a long-beaked bird. The geometry of the web mark; below 32 pt its small drawing; the colours follow the theme. */
export function VerikoraMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={VERIKORA} {...props} />;
}
