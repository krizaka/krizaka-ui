// Server-safe. The hero that needs no photo (krizaka-internal#8246): a band (the cover, or the shop's initials set large in
// its accent), the mark, the name, then what a client asks first — where, how much, when — and one action. No text is ever
// drawn over a photo: the mark stands on its own opaque tile, everything else is under the band.
import * as React from "react";

import { cn } from "../../cn";
import { Page } from "../../page/page";
import { FactsCard } from "../facts-card";
import type { ShopPhoto } from "../frame";
import { Photo } from "../photo";
import { StarGlyph } from "../star";
import { initialsOf } from "./initials";

/** One of the answers a client looks for first; without a `value` the row is not drawn. */
export type HeroAnswer = {
  id: string;
  /** The question, in a word (`Where`, `How much`, `When`). */
  term: string;
  /** The answer (`At your door`, `From $18`). */
  value?: React.ReactNode;
  /** What completes it (`Saint-Henri, Griffintown`, a link to check a postal code). */
  details?: React.ReactNode;
  /** The booking card beside the page says it too (`ShopFrame aside`): where the card is drawn, this row is not. */
  onCard?: boolean;
};

export type IdentityHeroProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** The shop's name: the page's `h1`, and where the initials come from. */
  title: string;
  /** One line of trade (`Dog walks · at your door`). */
  eyebrow?: React.ReactNode;
  lead?: React.ReactNode;
  facts?: React.ReactNode;
  actions?: React.ReactNode;
  cover?: ShopPhoto;
  focus?: "center" | "top" | "bottom";
  /** The shop's own logo (an `img`, an `svg`), decorative beside the name. Absent, its initials: never a default picture. */
  mark?: React.ReactNode;
  /** Open or closed right now, in words. */
  status?: { open: boolean; label: string; detail?: string };
  /** The score in words (`4.5`, `8 verified reviews`), and where the reviews are (`#reviews`). */
  score?: { value: string; label: string; href?: string };
  /** One to three answers: where, how much, when. */
  answers?: readonly HeroAnswer[];
};

const FOCUS = { center: "", top: "[&>img]:object-top", bottom: "[&>img]:object-bottom" } as const;
// The band reaches the edges of a phone's screen; from 40 rem it is a card of the page.
const BAND = "relative -mx-(--kz-gutter,0px) w-auto overflow-hidden @min-[40rem]:mx-0 @min-[40rem]:rounded-xl @min-[40rem]:border @min-[40rem]:border-border-default";

function Band({ cover, focus, initials }: Readonly<{ cover?: ShopPhoto; focus: "center" | "top" | "bottom"; initials: string }>) {
  if (cover) {
    return (
      <div data-band="photo" className={cn(BAND, "h-36 bg-surface-2 @min-[40rem]:h-70")}>
        <Photo photo={cover} ratio="21/9" priority sizes="(min-width: 72rem) 72rem, 100vw" className={cn("aspect-auto h-full rounded-none!", FOCUS[focus])} />
      </div>
    );
  }
  return (
    <div data-band="initials" aria-hidden className={cn(BAND, "h-22 border-b border-border-default bg-accent-soft @min-[40rem]:h-32")}>
      {/* A drawing, not text: the name is the title's, and the mark says the same initials at full contrast. */}
      <span data-initials={initials} className="absolute -bottom-[.3em] -right-[.04em] font-display text-[8.5rem] font-extrabold leading-none tracking-[-.06em] text-accent opacity-13 after:content-[attr(data-initials)] @min-[40rem]:text-[13rem]" />
    </div>
  );
}

/** The logo or the initials on an opaque tile. Its edge has the ink of the small text, seen at 3:1 on the page and on the band of initials. */
function Mark({ mark, initials }: Readonly<{ mark?: React.ReactNode; initials: string }>) {
  return (
    <div data-mark="" aria-hidden className="relative -mt-12 mb-1 grid h-16 w-16 place-items-center rounded-md border border-fg-muted bg-surface-1 p-[3px] font-display text-[1.375rem] font-extrabold leading-none tracking-tight text-fg-accent shadow-md @min-[40rem]:-mt-15 @min-[40rem]:h-20 @min-[40rem]:w-20 @min-[40rem]:text-[1.75rem]">
      <span className={cn("grid h-full w-full place-items-center overflow-hidden rounded-xs [&>:is(img,svg)]:h-full [&>:is(img,svg)]:w-full [&>:is(img,svg)]:object-contain", !mark && "bg-accent-soft")}>{mark || initials}</span>
    </div>
  );
}

function Score({ value, label, href }: Readonly<NonNullable<IdentityHeroProps["score"]>>) {
  const words = (
    <>
      <StarGlyph className="h-3.5 w-3.5 text-fg-warning" />
      <span><strong className="font-semibold tabular-nums text-fg">{value}</strong> · {label}</span>
    </>
  );
  const line = "inline-flex items-center gap-1.5";
  if (!href) {
    return <span className={line}>{words}</span>;
  }
  return <a href={href} className={cn(line, "-my-3 min-h-11 text-fg-secondary underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-ring")}>{words}</a>;
}

/** Who, where, how much, when — with or without a photo. */
export function IdentityHero({ title, eyebrow, lead, facts, actions, cover, focus = "center", mark, status, score, answers = [], className, ...props }: Readonly<IdentityHeroProps>) {
  const initials = initialsOf(title);
  const told = answers.filter((answer) => Boolean(answer.value)).slice(0, 3);
  return (
    <header data-first="" data-variant="identity" className={cn("kz-shop-section", className)} {...props}>
      <Page>
        <Band cover={cover} focus={focus} initials={initials} />
        <div className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-2 wrap-anywhere @min-[40rem]:px-5">
          <Mark mark={mark} initials={initials} />
          {eyebrow && <p className="m-0 text-sm font-medium text-fg-secondary">{eyebrow}</p>}
          <h1 className="kz-shop-title m-0 max-w-full text-balance font-display text-3xl leading-[1.12] tracking-tight text-fg @min-[40rem]:text-[2.75rem] @min-[40rem]:leading-[1.08]">{title}</h1>
          {lead && <p className="m-0 max-w-xl text-pretty text-base leading-normal text-fg-secondary @min-[40rem]:text-lg">{lead}</p>}
          {(status || score) && (
            <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 pt-0.5 text-sm text-fg-secondary">
              {status && (
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden data-open={status.open} className="h-2 w-2 shrink-0 rounded-full bg-fg-muted data-[open=true]:bg-fg-success" />
                  <span><strong className="font-semibold text-fg">{status.label}</strong>{status.detail && <> · {status.detail}</>}</span>
                </span>
              )}
              {score && <Score {...score} />}
            </p>
          )}
          {facts && <div className="flex flex-wrap items-center gap-2">{facts}</div>}
        </div>
        {told.length > 0 && (
          <FactsCard
            className="mt-3.5 @min-[40rem]:mt-5 @min-[40rem]:flex"
            row="grid-cols-[4.75rem_minmax(0,1fr)] @min-[40rem]:flex-1 @min-[40rem]:grid-cols-1 @min-[40rem]:content-start @min-[40rem]:gap-1 @min-[40rem]:border-l @min-[40rem]:border-t-0 @min-[40rem]:px-5 @min-[40rem]:py-4 @min-[40rem]:first:border-l-0"
            facts={told.map((answer) => ({
              id: answer.id,
              term: answer.term,
              onCard: answer.onCard,
              details: (
                <>
                  <strong className="block text-base font-bold tabular-nums text-fg">{answer.value}</strong>
                  {answer.details}
                </>
              ),
            }))}
          />
        )}
        {actions && <div data-hero-actions="" className="mt-3.5 grid gap-2 @min-[40rem]:mt-5 @min-[40rem]:flex @min-[40rem]:flex-wrap @min-[40rem]:items-center">{actions}</div>}
      </Page>
    </header>
  );
}
