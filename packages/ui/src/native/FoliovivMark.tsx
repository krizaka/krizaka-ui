import React from "react";

import { FOLIOVIV } from "../marks/folioviv-geometry";
import { NativeDrawnMark } from "./drawn-mark";
import type { NativeMarkProps } from "./mark-motion";

/** The Folioviv mark for React Native: the F with a hummingbird. The geometry of the web mark; below 32 pt its small drawing; the colours follow the theme. */
export function FoliovivMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={FOLIOVIV} {...props} />;
}
