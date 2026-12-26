// Story helper (never published): the base page of a trade drawn as a product draws it — the starter document walked section by
// section, each fed with what an example shop has. A shop with no photo gives none: the section is then not drawn.
import type * as React from "react";

import { buttonVariants } from "../button/button";
import { cn } from "../cn";
import { Input } from "../field";
import { PhoneGlyph } from "../glyphs";
import { adviser, type BaseShop, salon, walker } from "./base-page-data";
import { BookingCard, BookingSection, HoursSection } from "./booking";
import { ShopFrame } from "./frame";
import { GallerySection } from "./gallery";
import { HeroSection } from "./hero";
import { PoliciesSection } from "./policies";
import { ReviewsSection } from "./reviews";
import type { Section } from "./schema";
import { ServicesSection } from "./services";
import { type BaseStarterId, shopStarters } from "./starters";
import { StorySection } from "./story";
import { TeamSection } from "./team";
import { VisitSection } from "./visit";

const SHOPS: Record<BaseStarterId, BaseShop> = { baseAtHome: walker, baseStudio: salon, baseAdvice: adviser };
const quiet = cn(buttonVariants({ variant: "secondary", size: "md" }), "min-h-11");

const checkLink = <a href="#where" className="inline-flex min-h-11 items-center font-semibold text-fg-accent underline underline-offset-3 -mb-2.5 -mt-2">Vérifier mon code postal</a>;

/** The product's own question, under the names of the areas. */
const areasCheck = (
  <form className="grid gap-1.5" onSubmit={(e) => e.preventDefault()}>
    <label htmlFor="postal" className="text-sm font-semibold text-fg">Votre code postal</label>
    <div className="flex gap-2">
      <Input id="postal" name="postal" autoComplete="postal-code" placeholder="H4C 1A1" className="min-h-11 min-w-0 flex-1" />
      <button type="submit" className={quiet}>Vérifier</button>
    </div>
  </form>
);

function Drawn({ section, shop, photos }: Readonly<{ section: Section; shop: BaseShop; photos: 0 | 1 | 3 }>): React.ReactNode {
  const phone = { href: shop.phone.href, label: shop.phone.label };
  switch (section.type) {
    case "hero":
      return (
        <HeroSection
          variant={section.variant}
          title={shop.name}
          eyebrow={shop.trade}
          lead={shop.promise}
          cover={photos > 0 ? shop.cover : undefined}
          status={shop.status}
          score={shop.score}
          answers={shop.answers.map((answer) => ({ ...answer, details: answer.id === "where" && shop.areas ? <>{answer.details}<br />{checkLink}</> : answer.details, onCard: answer.id === "when" }))}
          actions={
            <>
              <a id="hero-book" href="#services" className={buttonVariants({ variant: "primary", size: "lg" })}>Réserver</a>
              <a href={phone.href} className={cn(buttonVariants({ variant: "ghost", size: "md" }), "min-h-11 gap-2 text-fg-accent")}><PhoneGlyph aria-hidden className="h-4 w-4" />Appeler {phone.label}</a>
            </>
          }
        />
      );
    case "services":
      return <ServicesSection id="services" variant={section.variant} title="Services et prix" lead="Choisissez un service pour voir les heures libres." listLabel="Services" services={shop.services} groupBy={section.settings.groupBy} showIncluded={section.settings.included} chooseLabel="Choisir" popularLabel="Populaire" />;
    case "visit":
      return <VisitSection id="where" variant={section.variant} title={shop.areas ? "Secteurs desservis" : "Où et quand"} lead={shop.areasLead} hours={shop.hours} today="5" status={shop.status} hoursLabel="Heures" areas={shop.areas?.map((area) => area.name)} areasLabel="Quartiers desservis" areasCheck={shop.areas && areasCheck} address={shop.address} phone={section.settings.showPhone ? phone : undefined} map={shop.map} />;
    case "policies":
      return <PoliciesSection id="how" variant={section.variant} title="Comment ça se passe" steps={shop.steps} items={shop.rules} />;
    case "story":
      return shop.owner && <StorySection id="who" variant={section.variant} title={shop.ownerTitle} body={shop.bio ?? ""} owner={shop.owner} actions={<><a href={phone.href} className={quiet}>Appeler</a><a href="#write" className={quiet}>Écrire</a></>} />;
    case "gallery":
      return <GallerySection id="photos" variant={section.variant} title="Photos" label={`Photos, ${shop.name}`} photos={shop.photos.slice(0, photos)} />;
    case "reviews":
      return shop.reviews && <ReviewsSection id="avis" variant={section.variant} title="Avis" {...shop.reviews} />;
    case "team":
      return <TeamSection id="team" variant={section.variant} title="L'équipe" members={shop.team ?? []} />;
    case "booking":
      return (
        <>
          {section.variant === "next" && !shop.map?.places && <HoursSection id="hours" title="Heures" days={shop.hours} today="5" />}
          <BookingSection variant={section.variant} label="Réserver" href="#services" actionLabel="Réserver" title={`Prochaine place : ${shop.nextTime}`} body={shop.closing} nextTime={{ id: "next", label: shop.nextTime, href: "#services" }} nextTimeLabel="Prochaine place" hideWhileVisible="#hero-book" />
        </>
      );
    default:
      return null;
  }
}

/** The base page of a trade, with 0, 1 or 3 photos and the booking card beside it. */
export function BasePage({ starter, photos = 3 }: Readonly<{ starter: BaseStarterId; photos?: 0 | 1 | 3 }>) {
  const page = shopStarters[starter];
  const shop = SHOPS[starter];
  const card = <BookingCard label={`Réserver chez ${shop.name}`} nextTime={shop.nextTime} nextTimeLabel="Prochaine place libre" price={shop.price} href="#services" actionLabel="Réserver" phone={{ href: shop.phone.href, label: `Appeler ${shop.phone.label}` }} hours={shop.hours} hoursLabel="Heures" today="5" status={shop.status} note="Annulation gratuite jusqu'à 24 h avant." />;
  return (
    <main lang="fr">
      <ShopFrame preset={page.preset.id} density={page.density} accent={page.accent} aside={card}>
        {page.sections.map((section) => <Drawn key={section.key} section={section} shop={shop} photos={photos} />)}
      </ShopFrame>
    </main>
  );
}
