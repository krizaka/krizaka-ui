import { AgentsMark } from "./AgentsMark";
import { type BrandId, BrandLogo } from "./BrandLogo";
import { KridocMark } from "./KridocMark";
import type { MarkProps } from "./shared";

export type { BrandId } from "./BrandLogo";

/** The marks of the services, kept out of `BrandLogo` (the shared chrome's bundle, krizaka-ui#837). */
const SERVICES = { kridoc: KridocMark, agents: AgentsMark } as const;

/**
 * A mark by its id: a brand (`BrandId`, which also keys the palettes), Kridoc — the managed storage (`kridoc`) — or
 * Krizaka Agents (`agents`), which has a mark and no palette of its own.
 */
export type MarkId = BrandId | keyof typeof SERVICES;

const isService = (id: MarkId): id is keyof typeof SERVICES => Object.hasOwn(SERVICES, id);

/** The mark of a Krizaka brand or service by id — for navigation, cards and lists driven by data. */
export function ProductLogo({ id, ...props }: Readonly<MarkProps & { /** The mark: `krizaka`, `kridoc`, `agents`, `sovkora`, `verikora` or `folioviv`. */ id: MarkId }>) {
  if (isService(id)) {
    const Mark = SERVICES[id];
    return <Mark {...props} />;
  }
  return <BrandLogo id={id} {...props} />;
}
