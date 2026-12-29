// Server-safe. The first screen of a page (blocks.css): never hidden until a script runs — it is the LCP; `data-arrive` plays once, in CSS alone.
import type * as React from "react";

import { BlockLink, type LinkComponent } from "../block-link";
import { cn } from "../cn";
import { ArrowGlyph } from "../glyphs";
import { Page, type PageSize } from "../page/page";
import { SectionBackdrop } from "../section-backdrop/section-backdrop";

export type PageHeroProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  /** The page's title: the `h1`. */
  title: React.ReactNode;
  /** A short mono line above the title (where the reader is: `Open source · building block`). */
  eyebrow?: React.ReactNode;
  /** One or two sentences under the title: what the page gives the reader. */
  lead?: React.ReactNode;
  /** The way back to the parent page, above the eyebrow. */
  back?: { href: string; label: string };
  /** The app's link component for internal addresses (Next's `Link`); an `<a>` otherwise. */
  linkAs?: LinkComponent;
  /** Beside the text, on the right (above it on a phone): the page's bird, an illustration. Decorative or labelled by you. */
  aside?: React.ReactNode;
  /**
   * Where the aside goes on a phone: `before` the words (a page's bird), or `after` the title, the lead and the actions (a
   * picture that illustrates them). With `after` the two columns start at 75rem, not at 720 px.
   * @default "before"
   */
  asideOn?: "before" | "after";
  /** The state of the product in one plain sentence, under the lead (`Access is by invitation.`): no badge, not announced. */
  status?: React.ReactNode;
  /**
   * The brand's backdrop behind the hero (the gradient, the dome; `grid` adds the perspective floor).
   * @default "grid"
   */
  backdrop?: "grid" | "plain" | "none";
  /**
   * `center` for a page that opens on its title alone (a hub, a contact page).
   * @default "start"
   */
  align?: "start" | "center";
  /**
   * The width of the content.
   * @default "default"
   */
  size?: PageSize;
  /** Under the lead: facts (`Facts`), actions (`ActionBar`), a search field. */
  children?: React.ReactNode;
  /**
   * Sets what follows the lead in a column; one wrapping row otherwise.
   * @default false
   */
  stack?: boolean;
};

/**
 * The first screen of a page: back link, eyebrow, `h1`, lead, the state, what follows them (facts, actions) and an aside.
 * On a public home, `data-arrive` writes the title (one `span` per sentence) and raises the rest, once (motion.css).
 */
export function PageHero({ title, eyebrow, lead, back, linkAs, aside, asideOn, status, stack, backdrop = "grid", align = "start", size, className, children, ...props }: Readonly<PageHeroProps>) {
  const body = (
    <Page size={size}>
      <div className="kz-hero-text">
        {back && (
          <BlockLink href={back.href} linkAs={linkAs} className="kz-hero-back">
            <ArrowGlyph direction="left" className="h-3.5 w-3.5" /> {back.label}
          </BlockLink>
        )}
        {eyebrow && <p className="kz-eyebrow">{eyebrow}</p>}
        <h1 className="kz-hero-title">{title}</h1>
        {lead && <p className="kz-hero-lead">{lead}</p>}
        {status && <p className="kz-hero-status">{status}</p>}
        {children && (
          <div className="kz-hero-extra" data-stack={stack ? "" : undefined}>
            {children}
          </div>
        )}
      </div>
      {aside && align === "start" && <div className="kz-hero-aside">{aside}</div>}
    </Page>
  );
  const shared = { className: cn("kz-hero", className), "data-align": align === "start" ? undefined : align, "data-aside-on": asideOn === "after" ? asideOn : undefined, ...props };
  if (backdrop === "none") return <header {...shared}>{body}</header>;
  return (
    <SectionBackdrop as="header" grid={backdrop === "grid"} {...shared}>
      {body}
    </SectionBackdrop>
  );
}
