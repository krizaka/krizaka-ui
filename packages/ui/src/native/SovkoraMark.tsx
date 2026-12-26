import React from "react";

import { SOVKORA } from "../marks/sovkora-geometry";
import { NativeDrawnMark } from "./drawn-mark";
import type { NativeMarkProps } from "./mark-motion";

/** The Sovkora mark for React Native: the long-beaked bird whose body closes into the O. The geometry of the web mark; below 32 pt its small drawing; the colours follow the theme. */
export function SovkoraMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={SOVKORA} {...props} />;
}
