import { DrawnMark } from "./DrawnMark";
import { KRIZAKA } from "./krizaka-geometry";
import type { MarkProps } from "./shared";

/**
 * The Krizaka mark (the company): a quill whose tip is a pen nib, with a red ink dot (krizaka-internal#3845). Below
 * 32 px its small drawing; the colours follow the page's theme, or the pinned `theme`.
 */
export function KrizakaLogo(props: Readonly<MarkProps>) {
  return <DrawnMark geometry={KRIZAKA} {...props} />;
}
