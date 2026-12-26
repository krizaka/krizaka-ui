// Server-safe. The rules of the shop, in the open (ADR-007 §3): cancellation, prices, the booking window — a real
// description list, the owner's own words. `steps` says first what happens after booking, in up to three numbered steps, the
// rules beside them (krizaka-internal#8247); the words are the product's.
import { DescriptionList } from "@krizaka/ui/description-list";
import * as React from "react";

import { FactsCard } from "../facts-card";
import { ShopSection, type ShopSectionProps } from "../frame";

export type ShopPolicy = { id: string; term: string; details: React.ReactNode };

/** What happens, in order: a short title, one line. */
export type ShopStep = { id: string; title: React.ReactNode; details?: React.ReactNode };

export type PoliciesSectionProps = Omit<React.ComponentProps<"section">, "title"> & Pick<ShopSectionProps, "mascot"> & {
  /** @default "inline" */
  variant?: "inline" | "steps";
  title: React.ReactNode;
  /** `steps`: what happens after booking, up to three. Without one, the rules alone, as `inline`. */
  steps?: readonly ShopStep[];
  items: readonly ShopPolicy[];
};

function Steps({ steps }: Readonly<{ steps: readonly ShopStep[] }>) {
  return (
    // An empty marker, not `list-none`: Safari takes the list away from VoiceOver when the style is `none`.
    <ol className="m-0 [list-style-type:''] rounded-xl border border-border-default bg-surface-1 px-4 py-1 shadow-raised @min-[40rem]:px-5">
      {steps.map((step, i) => (
        <li key={step.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 border-t border-border-default py-3 first:border-t-0">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft font-display text-sm font-bold leading-none text-fg-accent">{i + 1}</span>
          <div className="min-w-0">
            <p className="m-0 text-base font-bold text-fg">{step.title}</p>
            {step.details && <p className="m-0 text-[15px] leading-normal text-fg-secondary">{step.details}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** What happens after booking, and the rules: cancellation, prices, the booking window. */
export function PoliciesSection({ variant = "inline", title, items, steps = [], className, ...props }: Readonly<PoliciesSectionProps>) {
  const told = variant === "steps" ? steps.slice(0, 3) : [];
  if (items.length === 0 && told.length === 0) {
    return null;
  }
  const facts = items.map((p) => ({ id: p.id, term: p.term, details: p.details }));
  return (
    <ShopSection title={title} className={className} data-variant={told.length > 0 ? "steps" : "inline"} {...props}>
      {told.length > 0 ? (
        <div className="grid items-start gap-3 @min-[40rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @min-[40rem]:gap-4">
          <Steps steps={told} />
          {facts.length > 0 && <FactsCard facts={facts} className="py-1 [&_dd]:text-fg" row="grid-cols-[6.5rem_minmax(0,1fr)] @min-[40rem]:px-5" term="text-sm" />}
        </div>
      ) : (
        <DescriptionList layout="inline" className="max-w-3xl" items={facts} />
      )}
    </ShopSection>
  );
}
