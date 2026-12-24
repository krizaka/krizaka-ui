import React from "react";

import { KRIZAKA } from "../marks/krizaka-geometry";
import { NativeDrawnMark } from "./drawn-mark";
import type { NativeMarkProps } from "./mark-motion";

/** The Krizaka mark for React Native: the quill whose tip is a pen nib, with its red ink dot. The geometry of the web mark; below 32 pt its small drawing; the colours follow the theme. */
export function KrizakaMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={KRIZAKA} {...props} />;
}
