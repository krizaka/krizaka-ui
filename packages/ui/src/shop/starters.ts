// The starter documents (ADR-007 §4, §8; krizaka-internal#8243): one base page, made of the same blocks, in three orders by how the
// trade meets its client. They hold no price, no text of a shop and no photo: references and rules only. A section with nothing to
// show is not drawn, so each order is right with 0, 1 or 12 photos. A published page is its owner's document: changing a starter
// never changes it, and every variant the former five used (`poster`, `split`, `tv`, `wall`, `filmstrip`…) stays in the catalogue.
import { DEPRECATED_SHOP_STARTERS, type DeprecatedShopStarterId } from "../deprecated";
import type { SectionOf, ShopPage } from "./schema";

const doc = (preset: string, sections: ShopPage["sections"]): ShopPage => ({ schema: 1, preset: { id: preset, version: 1 }, density: "airy", sections });

const hero: SectionOf<"hero"> = {
  key: "s_hero",
  type: "hero",
  variant: "identity",
  settings: { focus: "center" },
  blocks: [
    { key: "b_open", type: "fact", settings: { kind: "open-now" } },
    { key: "b_area", type: "fact", settings: { kind: "area" } },
    { key: "b_score", type: "fact", settings: { kind: "score" } },
  ],
};
const services = (extra: Partial<SectionOf<"services">["settings"]> = {}): SectionOf<"services"> => ({
  key: "s_services",
  type: "services",
  variant: "menu",
  settings: { source: "all", groupBy: "none", columns: 1, aside: "none", ...extra },
});
const steps: SectionOf<"policies"> = { key: "s_steps", type: "policies", variant: "steps", settings: { show: ["cancellation", "prices", "booking-window"] } };
const owner: SectionOf<"story"> = { key: "s_story", type: "story", variant: "card", settings: { body: {} } };
const photos: SectionOf<"gallery"> = { key: "s_photos", type: "gallery", variant: "tiles", settings: { source: "all", texture: "plaster" } };
const reviews: SectionOf<"reviews"> = { key: "s_reviews", type: "reviews", variant: "cards", settings: { rule: "best", count: 2 } };
const booking = (variant: "next" | "sticky", key: string): SectionOf<"booking"> => ({ key, type: "booking", variant, settings: { count: 4 } });
const last = [booking("next", "s_book"), booking("sticky", "s_sticky")] as const;

/** The shop comes to the client (pets, cleaning): the areas served, how it goes and who comes, before the photos. */
export const baseAtHome = doc("pets-canal", [
  hero,
  services(),
  { key: "s_visit", type: "visit", variant: "map", settings: { showPhone: false } },
  steps,
  owner,
  photos,
  reviews,
  ...last,
]);

/** The client comes to the shop (salon, workshop, coaching): the place's photos and people, then where and when. */
export const baseStudio = doc("salon-vitrine", [
  hero,
  services(),
  photos,
  reviews,
  { key: "s_team", type: "team", variant: "cards", settings: { source: "all" } },
  { key: "s_visit", type: "visit", variant: "split", settings: { showPhone: true } },
  steps,
  ...last,
]);

/** No place to come to (consulting): what each service includes, how it goes, who you work with. No map, no gallery. */
export const baseAdvice: ShopPage = { ...doc("consulting-bureau", [hero, services({ included: true }), steps, owner, reviews, ...last]), accent: "krizaka" };

const base = { baseAtHome, baseStudio, baseAdvice } as const;

/** The former starters, by id: the same key still reads a page, the base one of its trade. */
type FormerStarters = {
  /** @deprecated Use `baseStudio`; removed in the next major. */
  readonly salonCompact: ShopPage;
  /** @deprecated Use `baseStudio`; removed in the next major. */
  readonly salonEditorial: ShopPage;
  /** @deprecated Use `baseStudio`; removed in the next major. */
  readonly salonGallery: ShopPage;
  /** @deprecated Use `baseAtHome`; removed in the next major. */
  readonly petsRoute: ShopPage;
  /** @deprecated Use `baseAtHome`; removed in the next major. */
  readonly petsJournal: ShopPage;
};

/** The three base pages by id. The five former ids still read (`shopStarters.petsRoute`), and are not listed (`Object.keys`), as a defined property is not enumerable: « Start from » offers three. */
export const shopStarters: typeof base & FormerStarters = Object.defineProperties(
  { ...base },
  Object.fromEntries(Object.entries(DEPRECATED_SHOP_STARTERS).map(([id, now]) => [id, { value: base[now] }])),
) as typeof base & FormerStarters;

export type BaseStarterId = keyof typeof base;
/** A starter's id; the five former ones are deprecated. */
export type ShopStarterId = BaseStarterId | DeprecatedShopStarterId;
/** The ids to offer, in order. */
export const SHOP_STARTER_IDS = Object.keys(base) as readonly BaseStarterId[];
