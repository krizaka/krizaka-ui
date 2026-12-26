import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import BookingClosing from "../../registry/examples/shop/booking-closing";
import BookingClosingClosed from "../../registry/examples/shop/booking-closing-closed";
import BookingClosingMark from "../../registry/examples/shop/booking-closing-mark";
import BookingPanel from "../../registry/examples/shop/booking-panel";
import BookingSticky from "../../registry/examples/shop/booking-sticky";
import BookingStickyNext from "../../registry/examples/shop/booking-sticky-next";
import BookingStickyScrolled from "../../registry/examples/shop/booking-sticky-scrolled";
import BookingStrip from "../../registry/examples/shop/booking-strip";
import Cards from "../../registry/examples/shop/cards";
import Carousel from "../../registry/examples/shop/carousel";
import ContainerNarrow from "../../registry/examples/shop/container-narrow";
import GalleryFilmstrip from "../../registry/examples/shop/gallery-filmstrip";
import GalleryGrid from "../../registry/examples/shop/gallery-grid";
import GalleryMosaic from "../../registry/examples/shop/gallery-mosaic";
import GalleryWall from "../../registry/examples/shop/gallery-wall";
import BannerExample from "../../registry/examples/shop/hero-banner";
import HeroIdentity from "../../registry/examples/shop/hero-identity";
import HeroIdentityInitials from "../../registry/examples/shop/hero-identity-initials";
import HeroIdentityLongName from "../../registry/examples/shop/hero-identity-long-name";
import PosterExample from "../../registry/examples/shop/hero-poster";
import SplitExample from "../../registry/examples/shop/hero-split";
import TvExample from "../../registry/examples/shop/hero-tv";
import Index from "../../registry/examples/shop/index";
import Menu from "../../registry/examples/shop/menu";
import MenuColumns from "../../registry/examples/shop/menu-columns";
import MenuLongNames from "../../registry/examples/shop/menu-long-names";
import Page from "../../registry/examples/shop/page";
import { expectEdgeSeen, expectInScreen, expectOneRow, expectReadWhole, expectThumbTargets } from "../test/measures";

/** Shop page. Each story renders a named example of the registry (`registry/examples/shop/*`), in both themes. */
const meta = { title: "Primitives/Shop", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

// The compact price board: its section is at most 650 px high at 1440 px (ADR-007's mock-up: 633) and one screen at 390 × 844 (811).
// The rows stay in the screen, the names are read whole, and the touch of a row is at least 44 px high (krizaka-internal#7386).
const readsWhole = (width: number): Story["play"] => async ({ canvasElement }) => {
  await expect(window.innerWidth).toBe(width);
  const rows = [...canvasElement.querySelectorAll("[data-service]")];
  await expectInScreen(rows);
  await expectThumbTargets(canvasElement.querySelectorAll("[data-service] a"));
  for (const row of rows) {
    await expectReadWhole(row.querySelector("h3")!, row);
  }
};
export const Menu_: Story = { name: "Services · menu", render: () => <Menu />, parameters: { viewportWidth: 1440, maxHeight: { selector: "section[data-variant=menu]", px: 650 } }, play: readsWhole(1440) };
export const MenuTablet: Story = { name: "Services · menu (tablet)", render: () => <Menu />, parameters: { viewportWidth: 768, noOverflow: true }, play: readsWhole(768) };
export const MenuPhone: Story = { name: "Services · menu (phone)", render: () => <Menu />, parameters: { phone: true, noOverflow: true, maxHeight: { selector: "section[data-variant=menu]", px: 844 } }, play: readsWhole(390) };
export const MenuLongNamesPhone: Story = { name: "Services · menu, a long name (phone)", render: () => <MenuLongNames />, parameters: { phone: true, noOverflow: true }, play: readsWhole(390) };
export const MenuLongNamesSmall: Story = { name: "Services · menu, a long name (360 px)", render: () => <MenuLongNames />, parameters: { viewportWidth: 360, noOverflow: true }, play: readsWhole(360) };
export const MenuColumns_: Story = { name: "Services · menu, two columns", render: () => <MenuColumns /> };
export const Cards_: Story = { name: "Services · cards", render: () => <Cards /> };
export const Index_: Story = { name: "Services · index", render: () => <Index /> };
export const Carousel_: Story = { name: "Services · carousel", render: () => <Carousel />, parameters: { phone: true } };

export const HeroPoster: Story = { name: "Hero · poster", render: () => <PosterExample /> };
export const HeroPosterPhone: Story = { name: "Hero · poster (phone)", render: () => <PosterExample />, parameters: { phone: true, noOverflow: true } };
export const HeroSplit: Story = { name: "Hero · split", render: () => <SplitExample /> };
export const HeroSplitPhone: Story = { name: "Hero · split (phone)", render: () => <SplitExample />, parameters: { phone: true, noOverflow: true } };
export const HeroBanner: Story = { name: "Hero · banner", render: () => <BannerExample /> };
export const HeroTv: Story = { name: "Hero · tv", render: () => <TvExample />, parameters: { screenshot: false } };

/** The band's height, and every text under it: nothing is written over the photo (krizaka-internal#8246). */
const textUnderBand = (width: number, band: { px: number; exact?: boolean }): Story["play"] => async ({ canvasElement }) => {
  await expect(window.innerWidth).toBe(width);
  const photo = canvasElement.querySelector("[data-band]")!.getBoundingClientRect();
  await expect(photo.height).toBeGreaterThan(0);
  await expect(photo.height).toBeLessThanOrEqual(band.px);
  if (band.exact) {
    await expect(photo.height).toBe(band.px);
  }
  const texts = canvasElement.querySelectorAll("h1, p, dt, dd, a");
  await expect(texts.length).toBeGreaterThan(4);
  for (const text of texts) {
    await expect(text.getBoundingClientRect().top).toBeGreaterThanOrEqual(photo.bottom);
  }
  await expectInScreen(texts);
};
export const HeroIdentityPhone: Story = { name: "Hero · identity (phone)", render: () => <HeroIdentity />, parameters: { phone: true, noOverflow: true }, play: textUnderBand(390, { px: 144 }) };
export const HeroIdentityLaptop: Story = { name: "Hero · identity (laptop)", render: () => <HeroIdentity />, parameters: { viewportWidth: 1440 }, play: textUnderBand(1440, { px: 280, exact: true }) };
export const HeroIdentityInitialsPhone: Story = { name: "Hero · identity, no photo (phone)", render: () => <HeroIdentityInitials />, parameters: { phone: true, noOverflow: true }, play: textUnderBand(390, { px: 144 }) };
export const HeroIdentityInitialsLaptop: Story = { name: "Hero · identity, no photo (laptop)", render: () => <HeroIdentityInitials />, parameters: { viewportWidth: 1440 }, play: textUnderBand(1440, { px: 280 }) };
export const HeroIdentityLongName_: Story = {
  name: "Hero · identity, a long name (360 px)",
  render: () => <HeroIdentityLongName />,
  parameters: { viewportWidth: 360, noOverflow: true },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(360);
    const name = canvasElement.querySelector("h1")!;
    await expect(name.textContent!.length).toBeGreaterThanOrEqual(40);
    await expect(Math.max(...name.textContent!.split(/\s/).map((word) => word.length))).toBeGreaterThanOrEqual(30);
    await expectReadWhole(name, name.closest("header")!);
    await expectInScreen(canvasElement.querySelectorAll("header *:not([aria-hidden], [aria-hidden] *)"));
  },
};
/** The mark's edge is seen at 3:1 or more on what is around it: the band above, the page below (WCAG 1.4.11, krizaka-internal#8246). */
const markEdges: Story["play"] = async ({ canvasElement }) => {
  const marks = [...canvasElement.querySelectorAll("[data-mark]")];
  await expect(marks).toHaveLength(2);
  for (const mark of marks) {
    const page = mark.closest("header")!;
    const band = page.querySelector("[data-band]")!;
    await expect(mark.getBoundingClientRect().top).toBeLessThan(band.getBoundingClientRect().bottom);
    await expect(mark.getBoundingClientRect().bottom).toBeGreaterThan(band.getBoundingClientRect().bottom);
    await expectEdgeSeen(mark, [page, band], 3);
  }
};
/** The same hero in Folioviv's green, dark then light whatever the theme around: in a product's register, or on a Krizaka site (two pages in one: each in its `article`). */
const inBothThemes = (register: { "data-surface"?: "product" }) => (
  <div {...register}>
    <article className="theme-dark brand-folioviv bg-surface-0"><HeroIdentityInitials /></article>
    <article className="theme-light brand-folioviv bg-surface-0"><HeroIdentityInitials /></article>
  </div>
);
export const HeroIdentityMarkEdge: Story = { name: "Hero · identity, the mark's edge (a product, both themes)", render: () => inBothThemes({ "data-surface": "product" }), parameters: { screenshot: false }, play: markEdges };
export const HeroIdentityMarkEdgeSite: Story = { name: "Hero · identity, the mark's edge (a site, both themes)", render: () => inBothThemes({}), parameters: { screenshot: false }, play: markEdges };

/** The television's hero, drawn again on demand: what its first drawing holds is measured before anything has loaded. */
function TvDrawnAgain({ seen }: Readonly<{ seen: (drawn: HTMLElement) => void }>) {
  const [drawing, draw] = React.useReducer((n: number) => n + 1, 0);
  const root = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => seen(root.current!), [drawing, seen]);
  return (
    <>
      <div key={drawing} ref={root}><TvExample /></div>
      <button type="button" className="m-4 min-h-11 text-fg" onClick={draw}>Draw again</button>
    </>
  );
}
const drawings: { box: boolean; television: boolean; tv: DOMRect; text: DOMRect }[] = [];
const measureTv = (root: HTMLElement) => {
  const tv = root.querySelector("[data-tv-box], .kz-rtv")!;
  return { box: tv.matches("[data-tv-box]"), television: tv.matches(".kz-rtv"), tv: tv.getBoundingClientRect(), text: root.querySelector("h1")!.getBoundingClientRect() };
};
const noteDrawing = (root: HTMLElement) => {
  drawings.push(measureTv(root));
};
/** The television arrives in a box of its own size: nothing around it moves (krizaka-internal#8263). */
const tvArrives = (width: number): Story["play"] => async ({ canvasElement }) => {
  await expect(window.innerWidth).toBe(width);
  const arrived = () => waitFor(() => expect(canvasElement.querySelector(".kz-rtv")).toBeTruthy(), { timeout: 10_000 });
  await arrived();
  await document.fonts.ready;
  drawings.length = 0;
  await userEvent.click(within(canvasElement).getByRole("button", { name: "Draw again" }));
  await arrived();
  const [before] = drawings;
  await expect(before).toMatchObject({ box: true, television: false });
  const after = measureTv(canvasElement);
  await expect(after).toMatchObject({ box: false, television: true });
  await expect(after.tv.toJSON()).toEqual(before!.tv.toJSON());
  await expect(after.text.toJSON()).toEqual(before!.text.toJSON());
  await expect(within(canvasElement).getAllByText("CH 3 · Saint-Henri").length).toBeGreaterThan(0);
  await expect(canvasElement.querySelector(".kz-rtv video")).toBeTruthy();
  // Its own title and its own control, read inside it: the page around has a button too.
  const television = within(canvasElement.querySelector<HTMLElement>(".kz-rtv")!);
  await expect(television.getByRole("region", { name: "Latest video" })).toBeTruthy();
  await expect(television.getAllByRole("button", { name: /^(Play|Pause)$/ }).length).toBeGreaterThan(0);
};
export const HeroTvArrives: Story = { name: "Hero · tv, before and after it arrives", render: () => <TvDrawnAgain seen={noteDrawing} />, parameters: { viewportWidth: 1440, screenshot: false }, play: tvArrives(1440) };
export const HeroTvArrivesPhone: Story = { name: "Hero · tv, before and after it arrives (phone)", render: () => <TvDrawnAgain seen={noteDrawing} />, parameters: { phone: true, noOverflow: true, screenshot: false }, play: tvArrives(390) };

export const BookingStrip_: Story = { name: "Booking · strip", render: () => <BookingStrip /> };
export const BookingStripPhone: Story = { name: "Booking · strip (phone)", render: () => <BookingStrip />, parameters: { phone: true, noOverflow: true } };
export const BookingPanel_: Story = { name: "Booking · panel", render: () => <BookingPanel /> };
export const BookingClosing_: Story = { name: "Booking · closing", render: () => <BookingClosing /> };
export const BookingClosingPhone: Story = { name: "Booking · closing (phone)", render: () => <BookingClosing />, parameters: { phone: true, noOverflow: true } };
export const BookingClosingClosed_: Story = { name: "Booking · closing, closed today", render: () => <BookingClosingClosed /> };
export const BookingClosingMark_: Story = { name: "Booking · closing, mark only", render: () => <BookingClosingMark /> };
export const BookingClosingMarkPhone: Story = { name: "Booking · closing, mark only (phone)", render: () => <BookingClosingMark />, parameters: { phone: true, noOverflow: true } };
export const BookingSticky_: Story = { name: "Booking · sticky", render: () => <BookingSticky />, parameters: { phone: true } };

export const BookingStickyNext_: Story = {
  name: "Booking · sticky, the next free time (360 px)",
  render: () => <BookingStickyNext />,
  parameters: { viewportWidth: 360, noOverflow: true },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(360);
    const bar = canvasElement.querySelector("[data-variant='sticky']")!;
    const [time, action] = [bar.querySelector("p")!, bar.querySelector("a")!];
    await expectOneRow(time, action);
    await expectReadWhole(time, bar);
    await expectInScreen([time, action]);
    await expectThumbTargets([action]);
  },
};

export const GalleryMosaic_: Story = { name: "Gallery · mosaic", render: () => <GalleryMosaic /> };
export const GalleryMosaicPhone: Story = { name: "Gallery · mosaic (phone)", render: () => <GalleryMosaic />, parameters: { phone: true, noOverflow: true } };
export const GalleryFilmstrip_: Story = { name: "Gallery · filmstrip", render: () => <GalleryFilmstrip /> };
export const GalleryWall_: Story = { name: "Gallery · wall", render: () => <GalleryWall />, parameters: { screenshot: false } };
export const GalleryGrid_: Story = { name: "Gallery · grid", render: () => <GalleryGrid /> };

export const SalonPage: Story = {
  name: "A compact salon page",
  render: () => <Page />,
  parameters: { viewportWidth: 1440 },
  play: async () => {
    await expect(window.innerWidth).toBe(1440);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
export const SalonPagePhone: Story = {
  name: "A compact salon page (phone)",
  render: () => <Page />,
  parameters: { phone: true, noOverflow: true },
  play: async () => {
    await expect(window.innerWidth).toBe(390);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
export const SalonPageTablet: Story = {
  name: "A compact salon page (tablet)",
  render: () => <Page />,
  parameters: { viewportWidth: 768, noOverflow: true },
  play: async () => {
    await expect(window.innerWidth).toBe(768);
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};

// A 390 px column inside a 1440 px window: one column, as in a 390 px window (krizaka-ui#7385).
export const SectionInNarrowContainer: Story = {
  name: "Section in a 390 px container",
  render: () => <ContainerNarrow />,
  parameters: { viewportWidth: 1440 },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(1440);
    const list = canvasElement.querySelector("section ul") as HTMLElement;
    const columns = new Set([...list.children].map((li) => Math.round(li.getBoundingClientRect().left)));
    await expect(columns.size).toBe(1);
    await expect(list.getBoundingClientRect().width).toBeLessThanOrEqual(390);
  },
};
// The phone bar after the page scrolled: still on the bottom edge of the screen.
export const BookingStickyScrolled_: Story = {
  name: "Booking · sticky, after scrolling",
  render: () => <BookingStickyScrolled />,
  parameters: { phone: true },
  play: async ({ canvasElement }) => {
    await expect(window.innerWidth).toBe(390);
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await expect(window.scrollY).toBeGreaterThan(0);
    const bar = (canvasElement.querySelector("[data-variant='sticky']") as HTMLElement).getBoundingClientRect();
    await expect(bar.height).toBeGreaterThan(0);
    await expect(Math.abs(bar.bottom - window.innerHeight)).toBeLessThanOrEqual(1);
  },
};
