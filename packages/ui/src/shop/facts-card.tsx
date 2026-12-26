// Server-safe, internal. A few short facts on one card, the term beside its value: the three answers of the hero, the rules
// beside the steps. A real description list; a row that has nothing to say is not drawn.
import type * as React from "react";

import { cn } from "../cn";

export type ShopFact = { id: string; term: React.ReactNode; details: React.ReactNode; /** Said by the booking card too: not drawn where the card is. */ onCard?: boolean };

/** The facts as term and value; `row` gives the columns (`grid-cols-[4.75rem_minmax(0,1fr)]`: the terms' width), `term` adds to the terms. When the booking card says them all, the whole list goes where the card is: no empty box. */
export function FactsCard({ facts, className, row, term }: Readonly<{ facts: readonly ShopFact[]; className?: string; row: string; term?: string }>) {
  return (
    <dl data-on-card={facts.every((fact) => fact.onCard) ? "" : undefined} className={cn("m-0 rounded-xl border border-border-default bg-surface-1 shadow-raised", className)}>
      {facts.map((fact) => (
        <div key={fact.id} data-on-card={fact.onCard ? "" : undefined} className={cn("grid gap-3 border-t border-border-default px-4 py-2.5 first:border-t-0", row)}>
          <dt className={cn("pt-0.5 text-[13px] font-semibold text-fg-muted", term)}>{fact.term}</dt>
          <dd className="m-0 min-w-0 break-words text-[15px] leading-snug text-fg-secondary">{fact.details}</dd>
        </div>
      ))}
    </dl>
  );
}
