import React from "react";

import { AGENTS } from "../marks/agents-geometry";
import { KRIDOC } from "../marks/kridoc-geometry";
import type { MarkId } from "../marks/ProductLogo";
import { NativeDrawnMark } from "./drawn-mark";
import { FoliovivMark } from "./FoliovivMark";
import { KrizakaMark } from "./KrizakaMark";
import type { NativeMarkProps } from "./mark-motion";
import { SovkoraMark } from "./SovkoraMark";
import { VerikoraMark } from "./VerikoraMark";

/** The Kridoc mark (the crane K), drawn by `ProductMark id="kridoc"`. */
function KridocMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={KRIDOC} {...props} />;
}

/** The Krizaka Agents mark (the weaver's A), drawn by `ProductMark id="agents"`. */
function AgentsMark(props: Readonly<NativeMarkProps>) {
  return <NativeDrawnMark geometry={AGENTS} {...props} />;
}

const MARKS = { krizaka: KrizakaMark, kridoc: KridocMark, agents: AgentsMark, sovkora: SovkoraMark, verikora: VerikoraMark, folioviv: FoliovivMark } as const;

/**
 * The mark of a Krizaka brand or service by id, for React Native — the counterpart of the web `ProductLogo`: `krizaka`,
 * `kridoc`, `agents`, `sovkora`, `verikora` or `folioviv`.
 */
export function ProductMark({ id, ...props }: Readonly<NativeMarkProps & { id: MarkId }>) {
  const Mark = MARKS[id];
  return <Mark {...props} />;
}
