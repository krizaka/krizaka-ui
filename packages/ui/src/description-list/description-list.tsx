// Server-safe. Facts about one thing, as term and value: a job's details, a payout's breakdown, a profile. A real
// `<dl>` (each pair in a `<div>`, as HTML allows): stacked, inline (term beside its value), a grid of cards
// (`KeyValueGrid`) or rows of sentences. Every word is a prop.
import type * as React from "react";

import { tv } from "../tv";

export const descriptionList = tv({
  slots: {
    root: "m-0 w-full",
    pair: "min-w-0",
    term: "text-xs font-semibold text-fg-secondary",
    details: "m-0 min-w-0 break-words text-sm text-fg",
    hint: "mt-0.5 block text-xs text-fg-secondary",
    sentence: "max-w-[58ch]", // `rows` only
  },
  variants: {
    layout: {
      stacked: { root: "flex flex-col gap-4", details: "mt-1" },
      inline: {
        root: "divide-y divide-border-subtle",
        pair: "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2.5 first:pt-0 last:pb-0",
        term: "text-sm font-normal",
        details: "text-right font-medium tabular-nums",
      },
      grid: {
        root: "grid grid-cols-[repeat(auto-fill,minmax(var(--kz-kv-min,10rem),1fr))] gap-3",
        pair: "rounded-xl border border-border-default bg-surface-1 px-4 py-3",
        term: "",
        details: "mt-1 font-display text-lg font-bold tabular-nums",
      },
      // The name beside its sentence while both have room (the sentence keeps 20rem), above it otherwise: the list's own
      // width decides, not the window's. No container query: it would have no width of its own in a hero's aside.
      // The cell of the sentence takes all the spare room and only the sentence inside it stops at 58 characters: a cell that
      // stopped there would hand the rest to the name, which would no longer be `--kz-dl-term` wide.
      rows: {
        root: "divide-y divide-border-default border-y border-border-default",
        pair: "flex flex-wrap gap-x-6 gap-y-1 py-4",
        term: "grow basis-(--kz-dl-term,12.5rem) text-pretty text-body-md font-semibold text-fg",
        details: "grow-999 basis-80 text-pretty text-body-md",
        hint: "mt-1 text-body-sm",
      },
    },
  },
  defaultVariants: { layout: "stacked" },
});

export type DescriptionItem = {
  /** The term (“Status”, “Credits”) — passed translated. */
  term: React.ReactNode;
  /** The value: text, a `Badge`, a link. */
  details: React.ReactNode;
  /** A line under the value (a date, a unit). */
  hint?: React.ReactNode;
  /** A stable key, when the terms are not unique strings. */
  id?: string;
};

export type DescriptionListProps = Omit<React.ComponentProps<"dl">, "children"> & {
  /** The pairs, in reading order. */
  items: readonly DescriptionItem[];
  /** stacked (default: a details panel) · inline (term left, value right: a receipt, a summary) · grid (cards) · rows (a name then its
   * sentence between hairlines, at the reading size: facts, questions, properties; `--kz-dl-term` sets the names' width, 12.5rem). */
  layout?: "stacked" | "inline" | "grid" | "rows";
};

/** Term and value pairs — a job's details, a payout's breakdown — stacked, inline like a receipt, as cards, or as rows of sentences. */
export function DescriptionList({ items, layout, className, ...props }: Readonly<DescriptionListProps>) {
  const s = descriptionList({ layout });
  return (
    <dl className={s.root({ className })} {...props}>
      {items.map((item, i) => {
        const said = (
          <>
            {item.details}
            {item.hint ? <span className={s.hint()}>{item.hint}</span> : null}
          </>
        );
        return (
          <div key={item.id ?? (typeof item.term === "string" ? item.term : i)} className={s.pair()}>
            <dt className={s.term()}>{item.term}</dt>
            <dd className={s.details()}>{layout === "rows" ? <div className={s.sentence()}>{said}</div> : said}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export type KeyValueGridProps = Omit<DescriptionListProps, "layout"> & {
  /** The narrowest a card may be before the grid wraps, in rem. Default 10. */
  minWidth?: number;
};

/** Key figures as a grid of cards that wraps with the width: a job's numbers, an account's limits. */
export function KeyValueGrid({ minWidth = 10, style, ...props }: Readonly<KeyValueGridProps>) {
  return <DescriptionList layout="grid" style={{ ...style, ["--kz-kv-min" as string]: `${minWidth}rem` }} {...props} />;
}
