import { DrawnMark } from "./DrawnMark";
import { KRIDOC } from "./kridoc-geometry";
import type { MarkProps } from "./shared";

/**
 * The Kridoc mark (the managed storage, sold as « Kridoc by Krizaka »): the crane K, lightly refined
 * (krizaka-internal#3845), the same colours in both themes. Drawn by `ProductLogo id="kridoc"`; below 32 px its small drawing.
 */
export function KridocMark(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={KRIDOC} {...props} />;
}
