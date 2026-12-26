// Server-safe. What clients say (ADR-007 §3): `summary-cards` — the score stamp with its distribution beside two or three
// reviews; `quote` — one large review; `strip` — the score as one line (a hero's fact); `cards` — the score in one large line, then
// the reviews, their words first. Nothing is drawn under the host's
// `minCount` of verified reviews: a shop with two reviews shows none (the composer says why).
import { ReviewCard, type ReviewCardProps, ReviewReply, ReviewSummary, type ReviewSummaryProps } from "@krizaka/ui/reviews";
import * as React from "react";

import { cn } from "../../cn";
import { ShopSection, type ShopSectionProps } from "../frame";
import { StarGlyph } from "../star";

export type ReviewsVariant = "summary-cards" | "quote" | "strip" | "cards";

export type ShopReview = Omit<ReviewCardProps, "className" | "style"> & { id: string };

export type ReviewsSectionProps = Omit<React.ComponentProps<"section">, "title"> & Pick<ShopSectionProps, "mascot"> & {
  /** @default "summary-cards" */
  variant?: ReviewsVariant;
  title: React.ReactNode;
  /** The score and its distribution, with the words that name them (the stamp's, the count's, the meters'). */
  summary: Omit<ReviewSummaryProps, "minCount" | "className" | "style">;
  /** The reviews the host chose (`best` or `latest`), in order: two or three are drawn. `cards` does not draw the `date`. */
  reviews: readonly ShopReview[];
  /** How many reviews are drawn beside the stamp. @default 2 */
  count?: 1 | 2 | 3;
  /** The fewest verified reviews that may be shown at all. @default 5 */
  minCount?: number;
};

const STARS = [1, 2, 3, 4, 5];

/** `cards`: what a client wrote, first; then the score, who, and for which service; the owner's answer under it. */
function ReviewWords({ review: r }: Readonly<{ review: ShopReview }>) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border-default bg-surface-1 p-4 shadow-raised wrap-anywhere">
      <figure className="m-0 grid grow content-between gap-3">
        <blockquote className="m-0 whitespace-pre-wrap text-base leading-normal text-fg">{r.text}</blockquote>
        <figcaption className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-fg-secondary">
          <span className="inline-flex gap-px text-fg-warning">
            {STARS.slice(0, Math.round(r.rating)).map((n) => <StarGlyph key={n} className="h-3.5 w-3.5" />)}
            <span className="sr-only">{r.ratingText}</span>
          </span>
          <strong className="font-semibold text-fg">{r.author}</strong>
          {r.service && <span>{r.service}</span>}
        </figcaption>
      </figure>
      {r.reply && <ReviewReply {...r.reply} />}
    </div>
  );
}

/** The score of the shop and what its clients wrote. */
export function ReviewsSection({ variant = "summary-cards", title, summary, reviews, count = 2, minCount = 5, className, ...props }: Readonly<ReviewsSectionProps>) {
  if (summary.count < Math.max(1, minCount) || reviews.length === 0) return null;
  const shown = reviews.slice(0, count);
  if (variant === "strip") {
    return (
      <ShopSection aria-label={typeof title === "string" ? title : summary.summaryText} data-variant="strip" className={className} {...props}>
        <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-fg-secondary">
          <span className="rounded-sm border-2 border-border-strong px-2 py-0.5 font-mono text-base font-bold text-fg tabular-nums">{summary.scoreText}</span>
          <span>{summary.countText}</span>
          <span className="sr-only">{summary.summaryText}</span>
        </p>
      </ShopSection>
    );
  }
  if (variant === "cards") {
    return (
      <ShopSection title={title} className={className} data-variant="cards" {...props}>
        <p className="-mt-2 mb-3.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[15px] text-fg-secondary">
          <strong className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-fg">{summary.scoreText}</strong>
          {summary.countText}
        </p>
        <div className={cn("grid gap-3", shown.length > 1 && "@min-[40rem]:grid-cols-2", shown.length > 2 && "@min-[56rem]:grid-cols-3")}>
          {shown.map((r) => <ReviewWords key={r.id} review={r} />)}
        </div>
      </ShopSection>
    );
  }
  if (variant === "quote") {
    const r = shown[0]!;
    const { text, author, date, dateTime, service, ratingText } = r;
    return (
      <ShopSection title={title} className={className} data-variant="quote" {...props}>
        <figure className="m-0 max-w-3xl">
          <blockquote className="m-0 font-display text-2xl leading-snug text-fg @min-[40rem]:text-3xl">“{text}”</blockquote>
          <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2 text-sm text-fg-secondary">
            <span className="font-semibold text-fg">{author}</span>
            <time dateTime={dateTime}>{date}</time>
            {service && <span>· {service}</span>}
            <span className="sr-only">{ratingText}</span>
          </figcaption>
        </figure>
      </ShopSection>
    );
  }
  return (
    <ShopSection title={title} className={className} data-variant="summary-cards" {...props}>
      <div className="grid items-start gap-4 @min-[64rem]:grid-cols-[18rem_minmax(0,1fr)] @min-[64rem]:gap-8">
        <ReviewSummary {...summary} minCount={minCount} />
        <div className="grid gap-3 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
          {shown.map(({ id, ...review }) => (
            <ReviewCard key={id} {...review} />
          ))}
        </div>
      </div>
    </ShopSection>
  );
}
