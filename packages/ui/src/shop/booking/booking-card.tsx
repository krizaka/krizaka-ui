// Server-safe. The way to book, beside the page from 64 rem (krizaka-internal#8245): when, how much, one primary action, the
// phone, the week with today in bold, the cancellation rule in one line. Give it to `ShopFrame aside`, which keeps it in view. A named
// `section`, not an `aside`: the page draws it inside its `main`, where a complementary landmark is a violation (krizaka-ui#891).
import { buttonVariants } from "@krizaka/ui/button";
import type { OpeningDay, OpeningStatus } from "@krizaka/ui/opening-hours";
import type * as React from "react";

import { BlockLink, type LinkComponent } from "../../block-link";
import { cn } from "../../cn";
import { CheckGlyph, PhoneGlyph } from "../../glyphs";
import { WeekHours } from "./week-hours";

export type BookingCardProps = Omit<React.ComponentProps<"section">, "children"> & {
  /** The card's name (`Book at Pattes de Saint-Henri`). */
  label: string;
  /** The next free time, in words (`Monday 9:30`). Absent, the card starts with the price. */
  nextTime?: string;
  /** The words before it (`Next free time`). */
  nextTimeLabel?: string;
  /** The first price and how long it takes, in words (`From $18 · 20 to 60 min`). */
  price?: React.ReactNode;
  /** The booking page, or the services. */
  href: string;
  /** `Book`. */
  actionLabel: string;
  /** The second action, a quiet one: `Call 514-555-0100` and its `tel:`. */
  phone?: { label: string; href: string };
  /** The week. Without a day neither the hours nor their title are drawn. */
  hours?: readonly OpeningDay[];
  /** The title of the week (`Hours`), and the name of its list. Absent, the week has no title. */
  hoursLabel?: string;
  /** The id of today's day. */
  today?: string;
  /** Open or closed right now, in words. */
  status?: OpeningStatus;
  /** One rule, in one line (`Free cancellation up to 24 h before.`). */
  note?: React.ReactNode;
  linkAs?: LinkComponent;
};

const RULE = <hr className="m-0 w-full border-0 border-t border-solid border-border-default" />;

/** When, how much, book, call, the week: what a client needs to act, beside the page. */
export function BookingCard({ label, nextTime, nextTimeLabel, price, href, actionLabel, phone, hours = [], hoursLabel, today, status, note, linkAs, className, ...props }: Readonly<BookingCardProps>) {
  return (
    <section aria-label={label} className={cn("grid gap-4 rounded-xl border border-border-default bg-surface-1 p-5 text-fg shadow-md", className)} {...props}>
      {(nextTime || price) && (
        <p className="m-0 tabular-nums">
          {nextTime && nextTimeLabel && <span className="block text-[13px] font-semibold text-fg-muted">{nextTimeLabel}</span>}
          {nextTime && <strong className="block font-display text-2xl font-extrabold leading-tight tracking-tight text-fg">{nextTime}</strong>}
          {price && <span className="text-[15px] text-fg-secondary">{price}</span>}
        </p>
      )}
      <div className="grid gap-4">
        <BlockLink href={href} linkAs={linkAs} className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full no-underline")}>{actionLabel}</BlockLink>
        {phone && (
          <a href={phone.href} className={cn(buttonVariants({ variant: "ghost", size: "md" }), "min-h-11 w-full gap-2 text-fg-accent no-underline")}>
            <PhoneGlyph aria-hidden className="h-4 w-4" />
            {phone.label}
          </a>
        )}
      </div>
      {hours.length > 0 && (
        <>
          {RULE}
          {(hoursLabel || status) && (
            <div className="flex items-center justify-between gap-2">
              {hoursLabel && <h2 className="m-0 font-display text-[15px] font-bold leading-tight text-fg">{hoursLabel}</h2>}
              {status && (
                <p className="m-0 inline-flex items-center gap-1.5 text-[13px] leading-tight text-fg-secondary">
                  <span aria-hidden data-open={status.open} className="h-2 w-2 shrink-0 rounded-full bg-fg-muted data-[open=true]:bg-fg-success" />
                  {status.label}{status.detail && <> · {status.detail}</>}
                </p>
              )}
            </div>
          )}
          <WeekHours days={hours} today={today} label={hoursLabel} className="text-sm [&>li]:py-[3px]" />
        </>
      )}
      {note && (
        <>
          {RULE}
          <p className="m-0 flex items-baseline gap-2 text-sm text-fg-secondary">
            <CheckGlyph aria-hidden className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-fg-accent" />
            <span>{note}</span>
          </p>
        </>
      )}
    </section>
  );
}
