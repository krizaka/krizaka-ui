import { DrawnMark } from "./DrawnMark";
import type { MarkProps } from "./shared";
import { VERIKORA } from "./verikora-geometry";

/**
 * The Verikora mark: the V with a long-beaked bird, in ink and indigo (krizaka-internal#3845). Below 32 px its small
 * drawing; the colours follow the page's theme, or the pinned `theme`.
 */
export function VerikoraLogo(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={VERIKORA} {...props} />;
}
