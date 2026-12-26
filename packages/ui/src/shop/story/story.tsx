// Server-safe. The owner's words (ADR-007 §3): `quote` — a pull quote and a paragraph; `owner` — the owner's face, a
// paragraph, and a way to call or write; `card` — the same on one card, with what the owner does, for a page of cards. The words are the owner's, in the visitor's language; nothing is invented.
import { Avatar } from "@krizaka/ui/avatar";
import * as React from "react";

import { ShopSection, type ShopSectionProps } from "../frame";

export type StoryVariant = "quote" | "owner" | "card";

export type StorySectionProps = Omit<React.ComponentProps<"section">, "title"> & Pick<ShopSectionProps, "mascot"> & {
  /** @default "quote" */
  variant?: StoryVariant;
  title: React.ReactNode;
  /** `quote`: the pull quote. */
  quote?: string;
  /** The paragraph. */
  body: string;
  /** `owner` and `card`: who speaks; `role` (`Walker and owner`) in a `card` only. */
  owner?: { name: string; photo?: string; role?: string };
  /** `owner` and `card`: call or write (`ButtonLink`s). */
  actions?: React.ReactNode;
};

/** The owner's story, as a pull quote, a face and a paragraph, or one card. */
export function StorySection({ variant = "quote", title, quote, body, owner, actions, className, ...props }: Readonly<StorySectionProps>) {
  if (!body && !quote) return null;
  return (
    <ShopSection title={title} className={className} data-variant={variant} {...props}>
      {variant === "card" && (
        <div className="grid gap-3.5 rounded-xl border border-border-default bg-surface-1 p-4 shadow-raised wrap-anywhere @min-[40rem]:p-5">
          {owner && (
            <div className="flex items-center gap-3.5">
              <Avatar src={owner.photo} alt="" fallback={owner.name.slice(0, 1)} size="lg" className="border border-border-default bg-accent-soft [&>span]:font-display [&>span]:text-[1.375rem] [&>span]:font-extrabold [&>span]:text-fg-accent" />
              <div className="min-w-0">
                <p className="m-0 text-[17px] font-bold leading-snug text-fg">{owner.name}</p>
                {owner.role && <p className="m-0 text-sm text-fg-secondary">{owner.role}</p>}
              </div>
            </div>
          )}
          <p className="m-0 max-w-[40rem] text-base leading-relaxed text-fg">{body}</p>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      {variant === "owner" && (
        <div className="flex max-w-3xl items-start gap-4">
          {owner && <Avatar src={owner.photo} alt="" fallback={owner.name.slice(0, 1)} size="xl" />}
          <div className="min-w-0">
            {owner && <p className="m-0 font-semibold text-fg">{owner.name}</p>}
            <p className="m-0 mt-1 text-base leading-relaxed text-fg-secondary">{body}</p>
            {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
          </div>
        </div>
      )}
      {variant === "quote" && (
        <div className="grid max-w-4xl gap-4 @min-[48rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @min-[48rem]:gap-10">
          {quote && <blockquote className="m-0 border-s-2 border-accent ps-4 font-display text-2xl leading-snug text-fg">{quote}</blockquote>}
          <p className="m-0 text-base leading-relaxed text-fg-secondary">{body}</p>
        </div>
      )}
    </ShopSection>
  );
}
