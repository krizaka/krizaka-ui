import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import BookingCardExample from "../../registry/examples/shop/booking-card";
import BookingNextExample from "../../registry/examples/shop/booking-next";
import GalleryTilesExample from "../../registry/examples/shop/gallery-tiles";
import MenuIncludedExample from "../../registry/examples/shop/menu-included";
import ReviewsCardsExample from "../../registry/examples/shop/reviews-cards";
import StoryCardExample from "../../registry/examples/shop/story-card";
import { expectInScreen, expectReadWhole } from "../test/measures";
import { BasePage } from "./base-page";
import { demoReviews } from "./demo";
import { ShopFrame } from "./frame";
import { ReviewsSection } from "./reviews";
import type { BaseStarterId } from "./starters";
import { StorySection } from "./story";

/** The base page of a shop in its three trade orders (krizaka-internal#8243), each as a product draws it, with the booking card beside it (krizaka-internal#8245). */
const meta = { title: "Primitives/ShopBasePages", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
type Photos = 0 | 1 | 3;

/** What each order draws when the shop has photos, by the section's variant. */
const DRAWN: Record<BaseStarterId, readonly string[]> = {
  baseAtHome: ["identity", "menu", "map", "steps", "card", "tiles", "cards", "next", "sticky"],
  baseStudio: ["identity", "menu", "tiles", "cards", "cards", "split", "steps", "next", "sticky"],
  baseAdvice: ["identity", "menu", "steps", "card", "next", "sticky"],
};
const isDrawn = (el: Element) => el.getClientRects().length > 0;

/**
 * One page, one width, one number of photos: its sections in order and no other, none empty, no picture the shop did not give, nothing past the
 * screen. The map is drawn over tiles the runner refuses: from 40 rem a page that holds one is measured, not photographed.
 */
const page = (starter: BaseStarterId, width: 390 | 1440, photos: Photos): Story => ({
  render: () => <BasePage starter={starter} photos={photos} />,
  parameters: { viewportWidth: width, noOverflow: true, ...((photos === 1 || (width === 1440 && starter !== "baseAdvice")) && { screenshot: false }) },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(width);
    const sections = [...canvasElement.querySelectorAll(".kz-shop-main [data-variant]")].filter((el) => !el.parentElement!.closest("[data-variant]"));
    const expected = DRAWN[starter].filter((variant) => photos > 0 || variant !== "tiles");
    await expect(sections.map((el) => (el as HTMLElement).dataset.variant)).toEqual(expected);
    for (const section of sections.filter(isDrawn)) {
      const title = section.querySelector("h2")?.textContent ?? "";
      await expect(section.textContent!.length > title.length || section.querySelector("img") !== null, title).toBe(true);
    }
    const pictures = [...canvasElement.querySelectorAll("img")];
    const inTiles = starter === "baseAdvice" ? 0 : photos;
    await expect(pictures).toHaveLength(photos === 0 ? 0 : 1 + inTiles);
    for (const picture of pictures) {
      await expect(picture.alt).not.toBe("");
    }
    await expectInScreen(canvasElement.querySelectorAll(".kz-shop-main h1, .kz-shop-main h2, .kz-shop-main h3, .kz-shop-main p, .kz-shop-main dl, .kz-shop-main ol, .kz-shop-main ul"));
  },
});
export const AtHomePhoneNoPhoto: Story = { name: "A trade that comes to you · no photo (phone)", ...page("baseAtHome", 390, 0) };
export const AtHomePhoneOnePhoto: Story = { name: "A trade that comes to you · one photo (phone)", ...page("baseAtHome", 390, 1) };
export const AtHomePhoneThreePhotos: Story = { name: "A trade that comes to you · three photos (phone)", ...page("baseAtHome", 390, 3) };
export const AtHomeLaptopNoPhoto: Story = { name: "A trade that comes to you · no photo (laptop)", ...page("baseAtHome", 1440, 0) };
export const AtHomeLaptopOnePhoto: Story = { name: "A trade that comes to you · one photo (laptop)", ...page("baseAtHome", 1440, 1) };
export const AtHomeLaptopThreePhotos: Story = { name: "A trade that comes to you · three photos (laptop)", ...page("baseAtHome", 1440, 3) };
export const StudioPhoneNoPhoto: Story = { name: "A shop you come to · no photo (phone)", ...page("baseStudio", 390, 0) };
export const StudioPhoneOnePhoto: Story = { name: "A shop you come to · one photo (phone)", ...page("baseStudio", 390, 1) };
export const StudioPhoneThreePhotos: Story = { name: "A shop you come to · three photos (phone)", ...page("baseStudio", 390, 3) };
export const StudioLaptopNoPhoto: Story = { name: "A shop you come to · no photo (laptop)", ...page("baseStudio", 1440, 0) };
export const StudioLaptopOnePhoto: Story = { name: "A shop you come to · one photo (laptop)", ...page("baseStudio", 1440, 1) };
export const StudioLaptopThreePhotos: Story = { name: "A shop you come to · three photos (laptop)", ...page("baseStudio", 1440, 3) };
export const AdvicePhoneNoPhoto: Story = { name: "A trade with no place · no photo (phone)", ...page("baseAdvice", 390, 0) };
export const AdvicePhoneOnePhoto: Story = { name: "A trade with no place · one photo (phone)", ...page("baseAdvice", 390, 1) };
export const AdvicePhoneThreePhotos: Story = { name: "A trade with no place · three photos (phone)", ...page("baseAdvice", 390, 3) };
export const AdviceLaptopNoPhoto: Story = { name: "A trade with no place · no photo (laptop)", ...page("baseAdvice", 1440, 0) };
export const AdviceLaptopOnePhoto: Story = { name: "A trade with no place · one photo (laptop)", ...page("baseAdvice", 1440, 1) };
export const AdviceLaptopThreePhotos: Story = { name: "A trade with no place · three photos (laptop)", ...page("baseAdvice", 1440, 3) };

const frames = async (n = 2) => {
  for (let i = 0; i < n; i++) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
};
const box = (el: Element) => el.getBoundingClientRect();

/** The card beside the page stays 24 px under the top of the screen, to the last section, and covers no title. */
export const CardStaysInView: Story = {
  name: "The booking card stays beside the page",
  render: () => <BasePage starter="baseAtHome" />,
  parameters: { viewportWidth: 1440, screenshot: false },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(1440);
    const card = within(canvasElement).getByRole("region", { name: "Réserver chez Pattes de Saint-Henri" });
    const sections = [...canvasElement.querySelectorAll(".kz-shop-main > *")].filter(isDrawn);
    window.scrollTo(0, window.scrollY + box(sections.at(-1)!).bottom - window.innerHeight);
    await frames();
    await expect(window.scrollY).toBeGreaterThan(0);
    await expect(Math.round(box(card).top)).toBe(24);
    for (const title of canvasElement.querySelectorAll("h1, .kz-shop-main h2")) {
      if (isDrawn(title)) {
        await expect(box(title).right).toBeLessThanOrEqual(box(card).left);
      }
    }
    // What the card says is not said twice beside it, and the phone's bar is not drawn.
    await expect(isDrawn(canvasElement.querySelector("#hero-book")!)).toBe(false);
    await expect(isDrawn(canvasElement.querySelector("[data-variant='sticky']")!)).toBe(false);
    window.scrollTo(0, 0);
  },
};

/** On a phone the card is not drawn, and the bar is, once the hero's own action has left the screen. */
export const BarOnAPhone: Story = {
  name: "The bar books on a phone",
  render: () => <BasePage starter="baseAtHome" />,
  parameters: { viewportWidth: 390, screenshot: false },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(390);
    const bar = canvasElement.querySelector<HTMLElement>("[data-variant='sticky']")!;
    await expect(isDrawn(canvasElement.querySelector(".kz-shop-beside > *")!)).toBe(false);
    window.scrollTo(0, document.documentElement.scrollHeight / 2);
    await waitFor(() => expect(bar.inert).toBe(false));
    await waitFor(() => expect(Math.round(box(bar).bottom)).toBe(window.innerHeight));
    window.scrollTo(0, 0);
  },
};

/** A short phone: the hero's action is below the fold, so the bar is there before any scroll. */
export const BarOnAShortPhone: Story = {
  name: "The bar on a short phone (360 × 740)",
  render: () => (
    <>
      <p className="m-0 h-40 p-4 text-sm text-fg-secondary" lang="fr">La barre de la plateforme et son avis, au-dessus de la page.</p>
      <BasePage starter="baseAtHome" />
    </>
  ),
  parameters: { viewportWidth: 360, viewportHeight: 740, capture: "viewport" },
  play: async ({ canvasElement }) => {
    await expect([window.innerWidth, window.innerHeight]).toEqual([360, 740]);
    await expect(window.scrollY).toBe(0);
    await expect(box(canvasElement.querySelector("#hero-book")!).top).toBeGreaterThanOrEqual(740);
    const bar = canvasElement.querySelector<HTMLElement>("[data-variant='sticky']")!;
    await expect(bar.inert).toBe(false);
    await expect(Math.round(box(bar).bottom)).toBe(740);
    await expect(getComputedStyle(bar).opacity).toBe("1");
  },
};

/** Every control reached with the keyboard is seen: none stops under the bar (WCAG 2.2 SC 2.4.11). */
export const FocusAboveTheBar: Story = {
  name: "The keyboard never stops under the bar",
  render: () => <BasePage starter="baseAtHome" />,
  parameters: { viewportWidth: 390, screenshot: false },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(390);
    const bar = canvasElement.querySelector<HTMLElement>("[data-variant='sticky']")!;
    const controls = [...canvasElement.querySelectorAll<HTMLElement>(".kz-shop-main :is(a, button, input)")].filter((el) => isDrawn(el) && !bar.contains(el));
    await expect(controls.length).toBeGreaterThan(10);
    const last = controls.at(-1)!;
    const seen: HTMLElement[] = [];
    while (seen.at(-1) !== last && seen.length <= controls.length) {
      await userEvent.tab();
      await frames(3);
      const control = document.activeElement as HTMLElement;
      seen.push(control);
      if (!bar.inert) {
        await expect(box(control).top, control.textContent!).toBeLessThan(box(bar).top);
      }
      await expect(box(control).bottom, control.textContent!).toBeGreaterThan(0);
    }
    await expect(seen).toEqual(controls);
    window.scrollTo(0, 0);
  },
};

/** A client's or the owner's text is anything: an address with no space in it stays in its card, on the narrowest phone. */
const LONG = "https://example.com/" + "a-very-long-address-without-a-space".repeat(4).replaceAll("-", "");
export const LongWordsPhone: Story = {
  name: "A word longer than the card (360)",
  render: () => (
    <ShopFrame>
      <ReviewsSection variant="cards" title="Reviews" summary={demoReviews.summary} reviews={[{ ...demoReviews.reviews[0]!, text: LONG, author: LONG, service: LONG, reply: { label: "Answer", author: LONG, text: LONG } }]} />
      <StorySection variant="card" title="Who comes to your door" owner={{ name: LONG, role: LONG }} body={LONG} />
    </ShopFrame>
  ),
  parameters: { viewportWidth: 360, noOverflow: true, screenshot: false },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(360);
    const texts = [...canvasElement.querySelectorAll("blockquote, figcaption > *, .kz-review-reply p, [data-variant='card'] p")];
    await expect(texts).toHaveLength(9);
    for (const text of texts) {
      await expectReadWhole(text, text.closest(".shadow-raised")!);
    }
    await expectInScreen(texts);
  },
};

export const BookingCard_: Story = { name: "Example · the booking card beside the page", render: () => <BookingCardExample />, parameters: { viewportWidth: 1440 } };
export const BookingNext: Story = { name: "Example · booking, next", render: () => <BookingNextExample /> };
export const GalleryTiles: Story = { name: "Example · gallery, tiles", render: () => <GalleryTilesExample /> };
export const MenuIncluded: Story = { name: "Example · services, what is included", render: () => <MenuIncludedExample /> };
export const ReviewsCards: Story = { name: "Example · reviews, cards", render: () => <ReviewsCardsExample /> };
export const StoryCard: Story = { name: "Example · story, card", render: () => <StoryCardExample /> };
