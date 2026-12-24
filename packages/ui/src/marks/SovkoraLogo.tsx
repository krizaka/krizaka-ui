import { DrawnMark } from "./DrawnMark";
import type { MarkProps } from "./shared";
import { SOVKORA } from "./sovkora-geometry";

/**
 * The Sovkora mark: a long-beaked bird whose body closes into the O of sOvkora, in the Sovkora orange
 * (krizaka-internal#3845). Below 32 px its small drawing; the colours follow the page's theme, or the pinned `theme`.
 */
export function SovkoraLogo(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={SOVKORA} {...props} />;
}
