import { DrawnMark } from "./DrawnMark";
import { FOLIOVIV } from "./folioviv-geometry";
import type { MarkProps } from "./shared";

/**
 * The Folioviv mark: the F with a hummingbird, its beak pointing left from the top bar, in forest green
 * (krizaka-internal#3845). Below 32 px its small drawing; the colours follow the page's theme, or the pinned `theme`.
 */
export function FoliovivLogo(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={FOLIOVIV} {...props} />;
}
