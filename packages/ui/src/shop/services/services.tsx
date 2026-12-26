// Server-safe: no hook. The services of a shop (ADR-007 §3). `menu` — the compact price board, the default of every preset:
// one row per service on a card (an optional 56 px square thumbnail of the service's own photo, the whole name, « Popular »,
// the price in tabular figures, the duration, two lines at most of description), the row being one link that names the
// service (« Choose Short cut »), grouped by category under a lower-case typewriter note, in one column beside an `aside` (a plain block, never a landmark) or in two. `cards` (4:3, six at most), `index` (the
// Cahier's stamped cards), `carousel` (a snap strip, phone first). The section receives resolved services; it never fetches.
import { Badge } from "@krizaka/ui/badge";
import { buttonVariants } from "@krizaka/ui/button";
import { ServiceCard } from "@krizaka/ui/service-card";
import * as React from "react";

import { BlockLink, type LinkComponent } from "../../block-link";
import { cn } from "../../cn";
import { CheckGlyph, ChevronGlyph } from "../../glyphs";
import type { ShopPhoto } from "../frame";
import { ShopSection } from "../frame";
import { SHOP_LIMITS } from "../limits";
import { Photo } from "../photo";

export type ServicesVariant = "menu" | "cards" | "index" | "carousel";

/** A service as the product resolved it: its own photo (or none), its price already formatted. */
export type ShopService = {
  id: string;
  name: string;
  /** Formatted by the app (`$45`): the section never formats money. */
  price: string;
  /** The word before a varying price (`from`). */
  priceFrom?: string;
  /** `30 min`. */
  duration?: string;
  /** `Up to 5 dogs`. */
  capacity?: string;
  /** What it is, in one line (the menu draws two lines at most). */
  description?: string;
  /** What is included, one short line each (cards and index; the menu when `showIncluded`). */
  included?: readonly string[];
  /** The shop's category (`cuts`): the menu's group. */
  category?: string;
  /** The service's OWN photo. Never a default: without one the menu draws no thumbnail. */
  photo?: ShopPhoto;
  /** Booked most often (a real count): wears « Popular ». */
  popular?: boolean;
  /** The booking page with this service chosen. */
  href?: string;
};

export type ServicesSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** @default "menu" */
  variant?: ServicesVariant;
  services: readonly ShopService[];
  /** The section's `h2` (`Services`). */
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** `menu`: group by the services' `category`. @default "category" */
  groupBy?: "category" | "none";
  /** `menu` with no `aside`: one or two columns. @default 1 */
  columns?: 1 | 2;
  /** `menu`: the hours, the team and the address, beside the list from `lg` (sticky), below it on a phone. */
  aside?: React.ReactNode;
  /** `menu`: each service says what is included, under its description (consulting: a session, then a written report). @default false */
  showIncluded?: boolean;
  /** The action's words (`Choose`); its accessible name is « Choose Short cut ». */
  chooseLabel: string;
  /** « Popular ». */
  popularLabel: string;
  /** The list's accessible name when there is no group (`Services`). */
  listLabel?: string;
  /** The app's link component for the booking addresses. */
  linkAs?: LinkComponent;
};

const GROUP_NOTE = "m-0 mb-1 font-mono text-[13px] lowercase text-fg-secondary";

function groupsOf(services: readonly ShopService[], by: "category" | "none") {
  if (by === "none") return [{ name: undefined as string | undefined, items: services }];
  const groups: { name: string | undefined; items: ShopService[] }[] = [];
  for (const s of services) {
    const name = s.category;
    const group = groups.find((g) => g.name === name);
    if (group) group.items.push(s);
    else groups.push({ name, items: [s] });
  }
  return groups;
}

// The whole row is the link: it lies over the row, so the touch lands anywhere, and its words name the service. What the
// eye reads (« Choose » from 40 rem, a chevron on a phone) is decorative: one link, said once.
function MenuRow({ service, showIncluded, chooseLabel, popularLabel, linkAs }: Readonly<{ service: ShopService; showIncluded?: boolean; chooseLabel: string; popularLabel: string; linkAs?: LinkComponent }>) {
  const facts = [service.duration, service.capacity].filter(Boolean).join(" · ");
  return (
    <li
      className="relative flex min-h-14 items-start gap-3 border-t border-border-default px-4 py-3.5 first:rounded-t-xl first:border-t-0 last:rounded-b-xl has-[a:hover]:bg-surface-2 @min-[40rem]:items-center @min-[40rem]:gap-5 @min-[40rem]:px-5 @min-[40rem]:py-4 @min-[40rem]:in-data-[density=compact]:py-2.5"
      data-service={service.id}
    >
      {service.photo && (
        <Photo photo={service.photo} ratio="1/1" sizes="56px" className="h-12 w-12 shrink-0 rounded-md @min-[40rem]:h-14 @min-[40rem]:w-14" />
      )}
      <div className="min-w-0 flex-1 text-sm leading-snug text-fg-secondary">
        <h3 className="m-0 inline break-words text-base font-bold leading-tight text-fg">{service.name}</h3>
        {service.popular && <> <Badge tone="accent" size="sm" className="align-text-bottom">{popularLabel}</Badge></>}
        {facts && <p className="m-0 mt-0.5 tabular-nums">{facts}</p>}
        {service.description && <p className="m-0 mt-1 line-clamp-2">{service.description}</p>}
        {showIncluded && service.included && service.included.length > 0 && (
          <ul className="m-0 mt-1.5 grid list-none gap-0.5 p-0">
            {service.included.map((line) => (
              <li key={line} className="flex items-baseline gap-1.5"><CheckGlyph aria-hidden className="h-3 w-3 shrink-0 translate-y-px text-fg-accent" />{line}</li>
            ))}
          </ul>
        )}
      </div>
      <p className="m-0 shrink-0 whitespace-nowrap text-base font-bold leading-tight tabular-nums text-fg">
        {service.priceFrom && <span className="mr-1 text-xs font-medium text-fg-secondary">{service.priceFrom}</span>}
        {service.price}
      </p>
      {service.href && (
        <>
          <ChevronGlyph aria-hidden className="h-5 w-5 shrink-0 -rotate-90 text-fg-muted @min-[40rem]:hidden" />
          <span aria-hidden className={cn(buttonVariants({ variant: "secondary", size: "md" }), "hidden min-h-11 @min-[40rem]:inline-flex")}>{chooseLabel}</span>
          <BlockLink href={service.href} linkAs={linkAs} className="absolute inset-0 rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
            <span className="sr-only">{`${chooseLabel} ${service.name}`}</span>
          </BlockLink>
        </>
      )}
    </li>
  );
}

function Menu({ services, groupBy, columns, aside, chooseLabel, popularLabel, listLabel, linkAs, showIncluded }: Readonly<Required<Pick<ServicesSectionProps, "services" | "groupBy" | "columns" | "chooseLabel" | "popularLabel">> & Pick<ServicesSectionProps, "aside" | "listLabel" | "linkAs" | "showIncluded">>) {
  const groups = groupsOf(services, groupBy);
  const uid = React.useId();
  const list = (
    <div className={cn("grid gap-x-12", !aside && columns === 2 && "@min-[64rem]:grid-cols-2")}>
      {groups.map((g, i) => (
        <div key={g.name ?? i} className="mb-4 min-w-0 last:mb-0">
          {g.name && <p className={GROUP_NOTE} id={`${uid}-grp-${i}`}>{g.name}</p>}
          <ul aria-label={g.name ? undefined : listLabel} aria-labelledby={g.name ? `${uid}-grp-${i}` : undefined} className="m-0 list-none rounded-xl border border-border-default bg-surface-1 p-0 shadow-raised">
            {g.items.map((s) => (
              <MenuRow key={s.id} service={s} showIncluded={showIncluded} chooseLabel={chooseLabel} popularLabel={popularLabel} linkAs={linkAs} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
  if (!aside) return list;
  return (
    <div className="grid items-start gap-6 @min-[64rem]:grid-cols-[minmax(0,1fr)_20rem] @min-[64rem]:gap-12">
      {list}
      <div className="kz-shop-aside flex flex-col gap-4">{aside}</div>
    </div>
  );
}

/** The services of a shop: the price board by default, or cards, index cards, a carousel. */
export function ServicesSection({ variant = "menu", services, title, lead, groupBy = "category", columns = 1, aside, chooseLabel, popularLabel, listLabel, linkAs, showIncluded, className, ...props }: Readonly<ServicesSectionProps>) {
  const card = (s: ShopService, i: number, extra?: string) => (
    <ServiceCard
      key={s.id}
      name={s.name}
      price={s.price}
      priceFrom={s.priceFrom}
      duration={s.duration}
      capacity={s.capacity}
      description={s.description}
      included={s.included}
      tag={s.popular ? popularLabel : undefined}
      media={s.photo ? <img src={s.photo.src} srcSet={s.photo.srcSet} sizes="(min-width: 64rem) 18rem, 90vw" alt={s.photo.alt} loading="lazy" decoding="async" /> : undefined}
      mediaRatio="photo"
      variant={variant === "index" ? "index" : "default"}
      actionLabel={chooseLabel}
      href={s.href}
      linkAs={linkAs}
      className={extra}
      data-index={i}
    />
  );
  let body: React.ReactNode;
  if (variant === "menu") {
    body = <Menu services={services} groupBy={groupBy} columns={columns} aside={aside} chooseLabel={chooseLabel} popularLabel={popularLabel} listLabel={listLabel} linkAs={linkAs} showIncluded={showIncluded} />;
  } else if (variant === "carousel") {
    body = (
      <div role="group" aria-label={listLabel ?? (typeof title === "string" ? title : undefined)} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @min-[40rem]:mx-0 @min-[40rem]:px-0">
        {services.map((s, i) => card(s, i, "w-[78vw] max-w-72 shrink-0 snap-start @min-[40rem]:w-72"))}
      </div>
    );
  } else {
    const shown = variant === "cards" ? services.slice(0, SHOP_LIMITS.cards) : services;
    body = <div className="grid items-start gap-4 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">{shown.map((s, i) => card(s, i, "h-auto"))}</div>;
  }
  return (
    <ShopSection title={title} lead={lead} className={className} data-variant={variant} {...props}>
      {body}
    </ShopSection>
  );
}
