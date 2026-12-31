// Server-safe. Several items along one line of named stages (pull requests to main, orders through their states): each stage is
// a list named by its label and its count, what left the line stands under its stage with its reason in words.
import * as React from "react";
import { tv } from "tailwind-variants";

export const stageTrack = tv({
  slots: {
    root: "@container min-w-0",
    line: "flex flex-col @3xl:flex-row",
    stage: "relative flex min-w-0 flex-1 flex-col gap-2 border-l-2 border-fg-muted pb-5 pl-4 last:pb-0 @3xl:border-t-2 @3xl:border-l-0 @3xl:pt-4 @3xl:pr-3 @3xl:pb-0 @3xl:pl-0",
    stop: "absolute top-1 -left-[7px] h-3 w-3 rounded-full border-2 border-fg-muted bg-surface-0 @3xl:-top-[7px] @3xl:left-0",
    head: "m-0 flex flex-wrap items-baseline gap-x-2 text-sm font-semibold text-fg",
    count: "tabular-nums text-fg-secondary",
    hint: "m-0 text-xs text-fg-secondary",
    list: "m-0 flex list-none flex-col gap-1.5 p-0",
    item: "flex min-w-0 items-center gap-2 rounded-md border border-border-control bg-surface-0 px-2 py-1 text-sm text-fg",
    offItem: "flex min-w-0 flex-col gap-0.5 rounded-md border border-dashed border-fg-muted bg-surface-1 px-2 py-1 text-sm text-fg",
    dot: "h-2.5 w-2.5 shrink-0 rounded-full bg-(--kz-st-tone)",
    label: "min-w-0 wrap-anywhere",
    link: "min-w-0 wrap-anywhere rounded-sm underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus",
    words: "min-w-0 text-xs wrap-anywhere text-fg-secondary",
    more: "m-0 text-xs font-medium text-fg-secondary",
    end: "flex shrink-0 items-center border-l-2 border-fg-muted pt-1 pl-4 text-sm font-semibold text-fg @3xl:items-start @3xl:border-t-2 @3xl:border-l-0 @3xl:pt-4 @3xl:pl-0",
  },
});

// The marks that carry meaning (the line, its stops, the dashed edge, the dots) take text colours: they read on both themes; the edge of a card is a plain edge.
export type StageTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";
const TONE: Record<StageTone, string> = {
  neutral: "var(--kz-text-muted)",
  accent: "var(--kz-accent-text)",
  success: "var(--kz-success-text)",
  warning: "var(--kz-warning-text)",
  danger: "var(--kz-danger-text)",
  info: "var(--kz-info-text)",
};

export type Stage = {
  key: string;
  /** Its name, passed translated. */
  label: string;
  /** The true number of items at this stage, when `items` holds only some of them. By default, the items given. */
  count?: number;
  /** One line under the name: what happens there. */
  hint?: string;
};

export type StageItem = {
  id: string;
  /** The `key` of its stage; an item of no listed stage is not drawn. */
  stage: string;
  label: string;
  /** The colour of its dot; it only repeats what the words say. */
  tone?: StageTone;
  /** Where its name leads. */
  href?: string;
  /** It left the line: a mark (a glyph, hidden from assistive technology) and why, in a few words. */
  off?: { mark: React.ReactNode; words: string };
};

export type StageTrackLabels = {
  /** What the list cut at `max` still holds: `(n) => "+3"`. */
  more: (hidden: number) => string;
};
export const stageTrackLabels: StageTrackLabels = { more: (hidden) => `+${hidden}` };

export type StageTrackProps<T extends StageItem> = Omit<React.ComponentProps<"section">, "children"> & {
  /** The track's accessible name. */
  "aria-label": string;
  /** The stages, in order. */
  stages: readonly Stage[];
  /** The items, in the order each stage shows them. */
  items: readonly T[];
  /** Where the line leads (“main”, “Delivered”). */
  end?: React.ReactNode;
  /**
   * How many items a stage shows before « +n »; what left the line is kept first.
   * @default 6
   */
  max?: number;
  /** Wraps an item, for example in a hover card: it receives the item and what the track draws for it. */
  renderItem?: (item: T, drawn: React.ReactElement) => React.ReactNode;
  /** The router's link for items with an `href` (`next/link`). Default `a`. */
  linkAs?: React.ElementType;
  /** The words, passed translated. */
  labels?: Partial<StageTrackLabels>;
};

const itemsAt = <T extends StageItem>(items: readonly T[], stage: Stage) => items.filter((item) => item.stage === stage.key);
const countAt = (stage: Stage, here: readonly StageItem[]) => Math.max(stage.count ?? 0, here.length);

/** The track in words, one line per stage: for a terminal, a copy, a message. */
export function summaryText({ stages, items }: Readonly<{ stages: readonly Stage[]; items: readonly StageItem[] }>): string {
  return stages
    .map((stage) => {
      const here = itemsAt(items, stage);
      const names = here.map((item) => (item.off ? `${item.label} (${item.off.words})` : item.label)).join(", ");
      const head = `${stage.label}: ${countAt(stage, here)}`;
      return names ? `${head} · ${names}` : head;
    })
    .join("\n");
}

export function StageTrack<T extends StageItem>({ stages, items, end, max = 6, renderItem, linkAs, labels: given, className, ...props }: Readonly<StageTrackProps<T>>) {
  const id = React.useId();
  const labels = { ...stageTrackLabels, ...given };
  const s = stageTrack();
  const Link = (linkAs ?? "a") as React.ElementType;

  const draw = (item: T) => {
    const name = item.href ? <Link href={item.href} className={s.link()}>{item.label}</Link> : <span className={s.label()}>{item.label}</span>;
    const dot = <span aria-hidden className={s.dot()} style={{ ["--kz-st-tone" as string]: TONE[item.tone ?? "neutral"] }} />;
    const drawn = item.off ? (
      <div data-off="" data-tone={item.tone ?? "neutral"} className={s.offItem()}>
        <span className="flex min-w-0 items-center gap-2">{dot}{name}</span>
        <span className={s.words()}><span aria-hidden>{item.off.mark}</span> {item.off.words}</span>
      </div>
    ) : (
      <div data-tone={item.tone ?? "neutral"} className={s.item()}>{dot}{name}</div>
    );
    return <li key={item.id}>{renderItem ? renderItem(item, drawn) : drawn}</li>;
  };

  return (
    <section className={s.root({ className })} {...props}>
      <div className={s.line()}>
        {stages.map((stage, rank) => {
          const here = itemsAt(items, stage);
          const off = here.filter((item) => item.off).slice(0, Math.max(0, max));
          const on = here.filter((item) => !item.off).slice(0, Math.max(0, max - off.length));
          const shown = [...on, ...off];
          const total = countAt(stage, here);
          const headId = `${id}-${rank}`;
          return (
            <div key={stage.key} data-stage={stage.key} className={s.stage()}>
              <span aria-hidden className={s.stop()} />
              <p id={headId} className={s.head()}>
                {stage.label} <span className={s.count()}>{total}</span>
              </p>
              {stage.hint ? <p className={s.hint()}>{stage.hint}</p> : null}
              {shown.length > 0 ? (
                // What left the line comes after what is on it, under the same stage.
                <ul aria-labelledby={headId} className={s.list()}>
                  {shown.map(draw)}
                </ul>
              ) : null}
              {total > shown.length ? <p className={s.more()}>{labels.more(total - shown.length)}</p> : null}
            </div>
          );
        })}
        {end ? <div className={s.end()}>{end}</div> : null}
      </div>
    </section>
  );
}
