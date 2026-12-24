import { AGENTS } from "./agents-geometry";
import { DrawnMark } from "./DrawnMark";
import type { MarkProps } from "./shared";

/**
 * The Krizaka Agents mark: the weaver is the A, its strand the crossbar (krizaka-internal#3845). Drawn by
 * `ProductLogo id="agents"`; below 32 px its small drawing; the colours follow the page's theme, or the pinned `theme`.
 */
export function AgentsMark(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={AGENTS} {...props} />;
}
