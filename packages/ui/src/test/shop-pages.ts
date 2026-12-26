// Fixtures (never published): documents two owners saved from starters the library no longer offers (krizaka-internal#8243). They are data,
// written out: a page an owner saved must parse and draw exactly as saved, whatever becomes of the starter it came from.
import type { ShopPage } from "../shop/schema";

/** The three facts every former starter's hero held. */
const facts = [
  { key: "b_open", type: "fact", settings: { kind: "open-now" } },
  { key: "b_area", type: "fact", settings: { kind: "area" } },
  { key: "b_score", type: "fact", settings: { kind: "score" } },
] as const;

/** Saved from `petsJournal` of 5.13: a split hero, the ruled wall, the price board, the television, the closing call. */
export const savedPetsJournal = {
  schema: 1,
  preset: { id: "pets-carnet", version: 1 },
  density: "airy",
  sections: [
    { key: "s_hero", type: "hero", variant: "split", settings: { focus: "center" }, blocks: [...facts] },
    { key: "s_wall", type: "gallery", variant: "wall", settings: { source: "all", texture: "ridge" } },
    { key: "s_services", type: "services", variant: "menu", settings: { source: "all", groupBy: "category", columns: 1, aside: "none" } },
    { key: "s_tv", type: "video", variant: "tv", settings: { cabinet: "portable" } },
    { key: "s_book", type: "booking", variant: "panel", settings: { count: 4 } },
  ],
} satisfies ShopPage;

/** Saved from `salonCompact`: the page the document's and the composer's tests edit. */
export const savedSalon = {
  schema: 1,
  preset: { id: "salon-vitrine", version: 1 },
  density: "compact",
  sections: [
    { key: "s_hero", type: "hero", variant: "poster", settings: { focus: "center" }, blocks: [...facts] },
    { key: "s_services", type: "services", variant: "menu", settings: { source: "all", groupBy: "category", columns: 1, aside: "hours" } },
    { key: "s_times", type: "booking", variant: "strip", settings: { count: 4 } },
    { key: "s_photos", type: "gallery", variant: "filmstrip", settings: { source: "all", texture: "plaster" } },
    { key: "s_reviews", type: "reviews", variant: "summary-cards", settings: { rule: "best", count: 2 } },
    { key: "s_book", type: "booking", variant: "panel", settings: { count: 4 } },
  ],
} satisfies ShopPage;
