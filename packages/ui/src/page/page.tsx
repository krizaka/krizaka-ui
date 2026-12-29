// Server-safe. The frame of every page (blocks.css): one width, one pair of gutters, one vertical rhythm — so the
// navigation, the hero and every section line up on the same edges, at any width.
import * as React from "react";

import { cn } from "../cn";
import { SectionBackdrop, type SectionBackdropProps } from "../section-backdrop/section-backdrop";

export type PageSize = "narrow" | "default" | "wide" | "full";

/**
 * The paper under a page or a section (Cahier, ADR-004): `ruled` (Seyès squares), `lines` (lines only), `dot-grid` (a dot
 * every 24 px), `kraft` (brown paper with a grain: mount `PaperGrain` once), or plain.
 */
export type PagePaper = "ruled" | "lines" | "dot-grid" | "kraft";

type PaperProps = {
  /** The notebook's paper under the content: `ruled` (Seyès: 32 px squares, three fine lines), `lines` (lines only, a page to read), `dot-grid` (dots), `kraft` (brown, grained). */
  paper?: PagePaper;
  /** The red margin line on the left, where section numbers and notes hang (`§ 2`, `fig. 1`). */
  margin?: boolean;
};

export type PageProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * The width of the content: `default` (72rem, `--kz-page-max`), `narrow` (48rem, a reading column), `wide`
   * (88rem, documentation with a sidebar), `full` (the gutters only).
   * @default "default"
   */
  size?: PageSize;
  /** The element: `div` (default), `main`, `header`, `footer`, `section` or `article`. */
  as?: "div" | "main" | "header" | "footer" | "section" | "article";
} & PaperProps;

/** The page frame: centred, at most `--kz-page-max` wide, with the gutters of `--kz-page-gutter` (16 → 32 px). */
export function Page({ size = "default", as: Tag = "div", paper, margin, className, ...props }: Readonly<PageProps>) {
  return (
    <Tag
      data-size={size === "default" ? undefined : size}
      data-paper={paper}
      data-margin={margin ? "" : undefined}
      className={cn("kz-frame", className)}
      {...props}
    />
  );
}

export type SectionHeadingProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  /** The id of the title: the section's anchor and its accessible name. */
  id?: string;
  /** A short note above the title (the section's subject), in the note face, lower case — never an uppercase overline. */
  eyebrow?: React.ReactNode;
  /** The section's number, hung in the margin as a notebook numbers its pages (`§ 2`). */
  number?: React.ReactNode;
  /** The title. */
  title: React.ReactNode;
  /** One or two sentences under the title. */
  lead?: React.ReactNode;
  /** Actions on the right of the heading (a link to everything, a filter). */
  actions?: React.ReactNode;
  /**
   * The level of the title.
   * @default 2
   */
  level?: 2 | 3;
  /**
   * `md` for a section that argues, `sm` for a section of a reading page.
   * @default "md"
   */
  size?: "sm" | "md";
  /**
   * `center` for a heading that stands alone above a grid.
   * @default "start"
   */
  align?: "start" | "center";
  /** Rises into place once, as it enters the viewport (`[data-reveal]`, MotionObserver). Never on the first screen. */
  reveal?: boolean;
};

/** The head of a section: eyebrow (mono, the accent), title, lead — and its actions on the right. */
export function SectionHeading({ id, eyebrow, number, title, lead, actions, level = 2, size = "md", align = "start", reveal, className, ...props }: Readonly<SectionHeadingProps>) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <div
      className={cn("kz-heading", className)}
      data-size={size === "md" ? undefined : size}
      data-align={align === "start" ? undefined : align}
      data-actions={actions ? "" : undefined}
      data-reveal={reveal ? "" : undefined}
      {...props}
    >
      {number && <span className="kz-heading-number">{number}</span>}
      {eyebrow && <p className="kz-eyebrow">{eyebrow}</p>}
      <H id={id} className="kz-heading-title">
        {title}
      </H>
      {lead && <p className="kz-heading-lead">{lead}</p>}
      {actions && <div className="kz-heading-actions">{actions}</div>}
    </div>
  );
}

export type SectionProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  /** The anchor of the section: the id of its title (required with a `title`), or of the `section` itself without one. */
  id?: string;
  /** The heading's eyebrow. */
  eyebrow?: React.ReactNode;
  /** The section's number in the margin (`§ 2`). */
  number?: React.ReactNode;
  /** The section's title: an `h2` (a `SectionHeading`), which names the section for assistive technology. */
  title?: React.ReactNode;
  /** The heading's lead. */
  lead?: React.ReactNode;
  /** The heading's actions. */
  actions?: React.ReactNode;
  /**
   * The heading's size: `md` for a page that argues, `sm` for a reading page.
   * @default "md"
   */
  headingSize?: "sm" | "md";
  /**
   * The heading's alignment.
   * @default "start"
   */
  headingAlign?: "start" | "center";
  /**
   * `split`: from 64rem the heading beside its content (1 : 1.6), its actions under its lead; one column below, in the
   * same order. For a section with a title.
   * @default "stacked"
   */
  layout?: "stacked" | "split";
  /**
   * What arrives once, as the reader reaches it (MotionObserver): `section` for a public page, the title is written, the
   * lead and the content rise into place; `true` the heading alone, by a short fade. In a content whose rows arrive one by
   * one (`data-reveal="rise"`), only the rows move. Without a `title`, mark the content yourself: `[data-rise]`.
   * Without the script everything is there.
   */
  reveal?: boolean | "section";
  /** A hairline above the section, inside the gutters: the transition between two sections of the same surface. */
  divider?: boolean;
  /**
   * The vertical space above and below: `sm` (a reading page), `md`, `lg` (a page's main moments).
   * @default "md"
   */
  spacing?: "sm" | "md" | "lg";
  /**
   * The width of the content.
   * @default "default"
   */
  size?: PageSize;
  /** The brand's colour transition behind the section (SectionBackdrop): `true`, or its props (`direction`, `grid`…). */
  backdrop?: boolean | Omit<SectionBackdropProps, "as" | "children">;
} & PaperProps;

/**
 * A section of a page: full-bleed (its backdrop reaches the edges), its content in the page frame, its heading on top.
 * Sections follow each other on one rhythm; a `divider` or a `backdrop` marks the transition.
 */
export function Section({
  id,
  eyebrow,
  number,
  title,
  lead,
  actions,
  headingSize,
  headingAlign,
  layout,
  reveal,
  divider,
  spacing = "md",
  size,
  backdrop,
  paper,
  margin,
  className,
  children,
  ...props
}: Readonly<SectionProps>) {
  const heading = title && <SectionHeading id={id} eyebrow={eyebrow} number={number} title={title} lead={lead} actions={actions} size={headingSize} align={headingAlign} reveal={reveal === true} />;
  const body = (
    <Page size={size} data-margin={margin ? "" : undefined} data-reveal={reveal === "section" ? reveal : undefined}>
      {heading && layout === "split" ? (
        <div className="kz-section-split">
          {heading}
          <div>{children}</div>
        </div>
      ) : (
        <>
          {heading}
          {children}
        </>
      )}
    </Page>
  );
  const shared = {
    id: title ? undefined : id,
    "aria-labelledby": title && id ? id : undefined,
    "data-divider": divider ? "" : undefined,
    "data-spacing": spacing === "md" ? undefined : spacing,
    "data-paper": paper,
    ...props,
  };
  if (backdrop) {
    return (
      <SectionBackdrop {...(backdrop === true ? undefined : backdrop)} {...shared} className={cn("kz-section", className)}>
        {body}
      </SectionBackdrop>
    );
  }
  return (
    <section {...shared} className={cn("kz-section", className)}>
      {body}
    </section>
  );
}

export type TicksProps = {
  /** A sentence where words between backticks are code: "Every request carries a `requestId`." */
  children: string;
};

/** A sentence of a message catalogue where words between backticks read as code — no markup in the translations. */
export function Ticks({ children }: Readonly<TicksProps>) {
  const parts = children.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <code key={i} className="kz-ic">
            {part}
          </code>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

export interface Fact {
  /** A few words: `npm 2.5.0`, `Maven 0.1.0`, `in progress`. */
  label: string;
  /**
   * `ok` — published, usable today; `wip` — in progress, said honestly; `neutral` — a fact.
   * @default "neutral"
   */
  tone?: "ok" | "wip" | "neutral";
  /** Where the fact is proven (a registry page): the fact becomes a link. */
  href?: string;
  /**
   * A measured figure: always shown with its measurement date and its source, never alone. When set, `label` names the
   * figure and `href` is ignored (the link is the source's).
   */
  measure?: FactMeasure;
}

/** A measured value of a {@link Fact}. A value without a valid `measuredAt` is refused (an error), never shown alone. */
export interface FactMeasure {
  /** The figure, as read (`99.95`, `1.2`). */
  value: string | number;
  /** Its unit (`%`, `kB`, `ms`). */
  unit?: string;
  /** The day it was measured: ISO `YYYY-MM-DD`. Required. */
  measuredAt: string;
  /** The word before the date, translated by the app (`Measured`, `Mesuré le`). */
  measuredLabel?: string;
  /** Where it was read: a link when `href` is set, plain text otherwise. */
  source?: { label: string; href?: string };
}

export type FactsProps = React.HTMLAttributes<HTMLUListElement> & {
  /** The facts, in reading order. */
  items: readonly Fact[];
};

function assertMeasuredAt(fact: Fact, measure: FactMeasure) {
  const time = Date.parse(measure.measuredAt);
  const isDay = !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === measure.measuredAt;
  if (!isDay) {
    throw new Error(`Facts: the measured fact "${fact.label}" needs a measuredAt date (YYYY-MM-DD), got "${measure.measuredAt}"`);
  }
}

function MeasuredFact({ fact, measure }: Readonly<{ fact: Fact; measure: FactMeasure }>) {
  assertMeasuredAt(fact, measure);
  const { source } = measure;
  return (
    <span className="kz-fact kz-fact-measure">
      <span className="kz-fact-name">{fact.label}</span>{" "}
      <strong className="kz-fact-value">{[measure.value, measure.unit].filter(Boolean).join(" ")}</strong>
      <span className="kz-fact-meta">
        {measure.measuredLabel ? `${measure.measuredLabel} ` : ""}
        <time dateTime={measure.measuredAt}>{measure.measuredAt}</time>
        {source && (
          <>
            {" · "}
            {source.href ? (
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="kz-fact-source">
                {source.label}
              </a>
            ) : (
              <span>{source.label}</span>
            )}
          </>
        )}
      </span>
    </span>
  );
}

/** Compact facts on one line — a dot that says the state, a few mono words. Links open in a new tab. */
export function Facts({ items, className, ...props }: Readonly<FactsProps>) {
  return (
    <ul className={cn("kz-facts", className)} {...props}>
      {items.map((fact) => {
        if (fact.measure) {
          return (
            <li key={fact.label}>
              <MeasuredFact fact={fact} measure={fact.measure} />
            </li>
          );
        }
        const body = (
          <>
            <span className="kz-fact-dot" aria-hidden /> {fact.label}
          </>
        );
        const tone = fact.tone && fact.tone !== "neutral" ? fact.tone : undefined;
        return (
          <li key={fact.label}>
            {fact.href ? (
              <a href={fact.href} target="_blank" rel="noopener noreferrer" className="kz-fact" data-tone={tone}>
                {body}
              </a>
            ) : (
              <span className="kz-fact" data-tone={tone}>
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
