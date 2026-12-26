// Server-safe. The week, open to read: today in bold. The hours are the shop's own words; the block never reads the clock.
import type { OpeningDay } from "@krizaka/ui/opening-hours";
import type * as React from "react";

import { cn } from "../../cn";
import { ShopSection } from "../frame";

/** The seven days, one per line, today marked (`aria-current="date"`). */
export function WeekHours({ days, today, label, className }: Readonly<{ days: readonly OpeningDay[]; today?: string; label?: string; className?: string }>) {
  return (
    <ul aria-label={label} className={cn("m-0 list-none p-0 tabular-nums text-fg-secondary", className)}>
      {days.map((day) => (
        <li key={day.id} aria-current={day.id === today ? "date" : undefined} className="flex justify-between gap-4 aria-[current]:font-bold aria-[current]:text-fg">
          <span>{day.label}</span>
          <span className="text-right">{day.hours}</span>
        </li>
      ))}
    </ul>
  );
}

export type HoursSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** `Hours`. */
  title: React.ReactNode;
  days: readonly OpeningDay[];
  /** The id of today's day. */
  today?: string;
};

/** The week on a phone, before the closing call: a page with a `BookingCard` beside it already says it from 64 rem, and does not draw this there. */
export function HoursSection({ title, days, today, ...props }: Readonly<HoursSectionProps>) {
  if (days.length === 0) {
    return null;
  }
  return (
    <ShopSection title={title} data-narrow="" {...props}>
      <div className="rounded-xl border border-border-default bg-surface-1 px-4 py-2 shadow-raised">
        <WeekHours days={days} today={today} className="text-[15px] [&>li]:py-1.5" />
      </div>
    </ShopSection>
  );
}
