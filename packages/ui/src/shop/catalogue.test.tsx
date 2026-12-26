import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { render, screen, within } from "@testing-library/react";
import type * as React from "react";
import { describe, expect, it } from "vitest";

import ShopPageExample from "../../registry/examples/shop/page";
import { Button } from "../button/button";
import { axeViolations } from "../test/axe";
import { savedPetsJournal } from "../test/shop-pages";
import { BookingCard, BookingSection, HoursSection } from "./booking";
import { BulletinSection, liveFlyers } from "./bulletin";
import { SECTION_DEFINITIONS } from "./catalogue";
import { demoPets, demoSalon, type DemoShop } from "./demo";
import { faqJsonLd,FaqSection } from "./faq";
import { ShopFrame } from "./frame";
import { GallerySection } from "./gallery";
import { HeroSection } from "./hero";
import { initialsOf } from "./hero/initials";
import { PoliciesSection } from "./policies";
import { ReviewsSection } from "./reviews";
import { parseShopPage } from "./schema";
import { ServicesSection } from "./services";
import { SocialSection } from "./social";
import { StorySection } from "./story";
import { TeamSection } from "./team";
import { VideoSection } from "./video";
import { VisitSection } from "./visit";

const noMotion = () =>
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {} }),
  });
noMotion();

/** Every type × variant the catalogue draws, with the demo data of a shop. */
const renderers: Record<string, Record<string, (shop: DemoShop) => React.ReactElement>> = {
  hero: Object.fromEntries(
    (["poster", "split", "banner", "tv", "identity"] as const).map((variant) => [
      variant,
      (shop: DemoShop) => (
        <HeroSection
          variant={variant}
          title={shop.name}
          eyebrow={shop.eyebrow}
          lead={shop.promise}
          cover={shop.cover}
          actions={<Button variant="primary">Book</Button>}
          tv={{ src: "/clip.mp4", poster: shop.cover.src, title: "Latest video" } as never}
        />
      ),
    ]),
  ),
  services: Object.fromEntries(
    (["menu", "cards", "index", "carousel"] as const).map((variant) => [
      variant,
      (shop: DemoShop) => <ServicesSection variant={variant} title="Services" services={shop.services} chooseLabel="Choose" popularLabel="Popular" listLabel="Services" />,
    ]),
  ),
  booking: Object.fromEntries(
    (["strip", "panel", "closing", "sticky", "next"] as const).map((variant) => [
      variant,
      (shop: DemoShop) => <BookingSection variant={variant} label="Next free times" times={shop.times} href="#book" actionLabel="Book" title="Ready when you are" body="A few taps." />,
    ]),
  ),
  gallery: Object.fromEntries(
    (["mosaic", "filmstrip", "wall", "grid", "tiles"] as const).map((variant) => [
      variant,
      (shop: DemoShop) => <GallerySection variant={variant} title="Photos" label="Photos of the shop" photos={shop.photos} sign={shop.name} />,
    ]),
  ),
};

const play = { tiktok: "Load TikTok and play", "youtube-shorts": "Load YouTube and play", instagram: "Load Instagram and play" };
const reel = { id: "r1", platform: "tiktok" as const, url: "https://www.tiktok.com/@salon/video/7123456789012345678", title: "Latest reel" };
const summary = { score: 4.7, count: 38, distribution: [0, 1, 2, 7, 28] as [number, number, number, number, number], scoreText: "4.7 / 5", countText: "38 verified reviews", summaryText: "4.7 out of 5 from 38 reviews", starText: (s: number, n: number) => `${s} stars: ${n}` };
const reviewList = [
  { id: "a", author: "Nadia F.", date: "October 2026", dateTime: "2026-10", service: "Cut and blow-dry", rating: 5, ratingText: "5 out of 5", text: "The best blow-dry in the neighbourhood." },
  { id: "b", author: "Léo P.", date: "October 2026", dateTime: "2026-10", service: "Balayage", rating: 5, ratingText: "5 out of 5", text: "Jade listened, never pushed." },
];
const hoursProps = (shop: DemoShop) => ({ hours: shop.hours, status: shop.status, hoursLabel: "Hours", address: shop.address, phone: { href: "tel:5145550110", label: shop.phone } });
const mapProps = { label: "Where the salon is", center: [-73.58, 45.48] as [number, number], places: [{ position: [-73.58, 45.48] as [number, number], label: "Salon" }], showLabel: "Show the map" };

const rules = [
  { id: "cancel", term: "Cancellation", details: "Free up to 24 h before" },
  { id: "price", term: "Prices", details: "Before taxes" },
  { id: "window", term: "Booking", details: "Up to 60 days ahead" },
];
const steps = [
  { id: "pick", title: "You pick a service and a time", details: "The times shown are free." },
  { id: "reminder", title: "You get a reminder by e-mail" },
  { id: "report", title: "After the walk, a report", details: "A photo and a word." },
];

Object.assign(renderers, {
  video: {
    tv: (shop: DemoShop) => <VideoSection variant="tv" title="Latest" reels={[reel]} playLabels={play} cabinet="portable" channel={`CH 3 · ${shop.eyebrow}`} />,
    shorts: () => <VideoSection variant="shorts" title="Reels" reels={[reel, { ...reel, id: "r2" }]} playLabels={play} />,
  },
  reviews: Object.fromEntries((["summary-cards", "quote", "strip", "cards"] as const).map((variant) => [variant, () => <ReviewsSection variant={variant} title="Reviews" summary={summary} reviews={reviewList} />])),
  bulletin: Object.fromEntries((["board", "banner"] as const).map((variant) => [variant, () => <BulletinSection variant={variant} title="News" today="2026-10-27" flyers={[{ id: "f", text: "Closed Monday the 3rd.", signature: "Jade", until: "2026-11-03" }]} />])),
  team: Object.fromEntries((["row", "cards"] as const).map((variant) => [variant, (shop: DemoShop) => <TeamSection variant={variant} title="Team" members={shop.team.map((t) => ({ id: t.id, name: t.name, role: "Stylist" }))} />])),
  visit: Object.fromEntries((["card", "map", "split"] as const).map((variant) => [variant, (shop: DemoShop) => <VisitSection variant={variant} title="Visit" {...hoursProps(shop)} map={mapProps} />])),
  story: Object.fromEntries((["quote", "owner", "card"] as const).map((variant) => [variant, () => <StorySection variant={variant} title="Our story" quote="Cuts that last." body="Three friends opened the salon in 2019." owner={{ name: "Jade" }} />])),
  social: {
    links: () => <SocialSection variant="links" title="Follow us" links={[{ id: "a", platform: "instagram", url: "https://instagram.com/salon" }]} />,
    facade: () => <SocialSection variant="facade" title="Follow us" links={[{ id: "a", platform: "tiktok", url: reel.url }]} playLabels={play} />,
  },
  faq: { list: () => <FaqSection title="Questions" questions={[{ id: "q", question: "Do I need to book?", answer: "Yes." }]} /> },
  policies: Object.fromEntries((["inline", "steps"] as const).map((variant) => [variant, () => <PoliciesSection variant={variant} title="Policies" items={rules} steps={steps} />])),
});

const cases = Object.entries(renderers).flatMap(([type, variants]) => Object.keys(variants).map((variant) => ({ type, variant })));

describe("the shop catalogue", () => {
  it("draws every variant of every type, and no variant the schema does not know", () => {
    for (const type of Object.keys(renderers)) {
      const def = SECTION_DEFINITIONS.find((d) => d.type === type)!;
      expect(Object.keys(renderers[type]!), type).toEqual([...def.variants]);
    }
    expect(Object.keys(renderers).sort()).toEqual(SECTION_DEFINITIONS.map((d) => d.type).sort());
  });

  describe.each(cases)("$type · $variant", ({ type, variant }) => {
    it.each([demoSalon, demoPets])("renders $name with no axe violation", async (shop) => {
      const { container } = render(renderers[type]![variant]!(shop));
      expect(container.firstElementChild).toBeTruthy();
      expect(await axeViolations(container)).toEqual([]);
    });

    it("has an h1 only in the hero", () => {
      const { container } = render(renderers[type]![variant]!(demoSalon));
      expect(container.querySelectorAll("h1")).toHaveLength(type === "hero" ? 1 : 0);
    });

    it("draws every image in a box of a fixed ratio (CLS 0), once", () => {
      const { container } = render(renderers[type]![variant]!(demoSalon));
      const imgs = [...container.querySelectorAll("img")];
      for (const img of imgs) {
        // a ratio box of this family, the cover hero's own box, a cabinet, a polaroid print or a gallery tile
        const boxed = img.closest("[data-ratio], [data-cover], .kz-rtv, .kz-polaroid, li, figure, [class*='aspect-']");
        expect(boxed, img.getAttribute("src") ?? "").toBeTruthy();
      }
      const srcs = imgs.map((i) => i.getAttribute("src"));
      expect(new Set(srcs).size, "a photo twice on one section").toBe(srcs.length);
    });
  });
});

describe("services · menu", () => {
  it("is a real list, grouped by category under a note, with the price as text", () => {
    render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" />);
    const groups = screen.getAllByRole("list");
    expect(groups.map((g) => g.getAttribute("aria-labelledby") !== null)).toEqual([true, true, true]);
    expect(screen.getByText("cuts")).toBeTruthy();
    expect(screen.getByText("$45")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("makes the whole row one link that names its service, with nothing to report by axe (krizaka-internal#7386)", async () => {
    const { container } = render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" />);
    const rows = screen.getAllByRole("listitem");
    demoSalon.services.forEach((s, i) => {
      const links = within(rows[i]!).getAllByRole("link");
      expect(links).toHaveLength(1);
      expect(links[0]!.textContent).toBe(`Choose ${s.name}`);
      expect(links[0]!.getAttribute("href")).toBe(s.href);
      // the link covers the row: the touch lands anywhere on it
      expect(links[0]!.className.split(" ")).toEqual(expect.arrayContaining(["absolute", "inset-0"]));
      expect(rows[i]!.className.split(" ")).toContain("relative");
    });
    expect(await axeViolations(container)).toEqual([]);
  });

  it("never cuts a name: a 45-character service wraps (krizaka-internal#7386)", () => {
    const name = "Promenade en groupe au parc et au canal 60 min";
    expect(name.length).toBeGreaterThanOrEqual(45);
    render(<ServicesSection title="Services" services={[{ ...demoSalon.services[0]!, name }]} chooseLabel="Choose" popularLabel="Popular" />);
    const heading = screen.getByRole("heading", { level: 3, name });
    for (let el: HTMLElement | null = heading; el && el.tagName !== "LI"; el = el.parentElement) {
      expect(el.className).not.toMatch(/truncate|line-clamp|whitespace-nowrap|overflow-hidden/);
    }
  });

  it("puts the duration, then the description on their own lines, in the text face, two lines at most", () => {
    render(<ServicesSection title="Services" services={demoPets.services} chooseLabel="Choose" popularLabel="Popular" />);
    expect(screen.getByText("30 min · 1 dog").className).toContain("tabular-nums");
    expect(screen.getByText("30 min · 1 dog").className).not.toContain("font-mono");
    expect(screen.getByText("A loop of the block and a drink of water").className).toContain("line-clamp-2");
  });

  it("shows « Choose » from 40 rem and a chevron on a phone, both decorative", () => {
    render(<ServicesSection title="Services" services={[demoSalon.services[0]!]} chooseLabel="Choose" popularLabel="Popular" />);
    const row = screen.getByRole("listitem");
    const choose = within(row).getByText("Choose", { selector: "span[aria-hidden]" });
    expect(choose.className.split(" ")).toEqual(expect.arrayContaining(["hidden", "@min-[40rem]:inline-flex"]));
    expect(row.querySelector("svg[aria-hidden]")!.getAttribute("class")).toContain("@min-[40rem]:hidden");
  });

  it("draws a thumbnail only for a service that has its own photo", () => {
    render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" />);
    const rows = screen.getAllByRole("listitem");
    const withPhoto = demoSalon.services.map((s) => Boolean(s.photo));
    expect(rows.map((r) => r.querySelector("img") !== null)).toEqual(withPhoto);
    expect(withPhoto).toContain(false);
    // the thumbnail is the service's own photo, in a 1:1 box
    const chair = within(rows[1]!).getByRole("img");
    expect(chair.getAttribute("src")).toBe(demoSalon.services[1]!.photo!.src);
    expect(chair.closest("[data-ratio]")!.getAttribute("data-ratio")).toBe("1/1");
  });

  it("marks « Popular » only where the data says so, and « from » before a varying price", () => {
    render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" />);
    expect(screen.getAllByText("Popular")).toHaveLength(1);
    expect(screen.getAllByText("from")).toHaveLength(2);
  });

  it("puts the aside beside the list, and two columns only when nothing is beside it", () => {
    const { container, rerender } = render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" aside={<p>Open now</p>} columns={2} />);
    expect(container.querySelector(".kz-shop-aside")?.textContent).toBe("Open now");
    expect(container.querySelector(".\\@min-\\[64rem\\]\\:grid-cols-2")).toBeNull();
    rerender(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" columns={2} />);
    expect(container.querySelector(".\\@min-\\[64rem\\]\\:grid-cols-2")).toBeTruthy();
  });

  it("keeps the aside out of the landmarks: a complementary inside main is a violation (krizaka-ui#891)", async () => {
    const { container } = render(
      <main>
        <ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" aside={<p>Open now</p>} />
      </main>,
    );
    expect(container.querySelector("aside")).toBeNull();
    expect(screen.queryByRole("complementary")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it("does not group when asked not to", () => {
    render(<ServicesSection title="Services" services={demoSalon.services} chooseLabel="Choose" popularLabel="Popular" groupBy="none" listLabel="All services" />);
    expect(screen.getAllByRole("list")).toHaveLength(1);
    expect(screen.getByRole("list", { name: "All services" })).toBeTruthy();
  });
});

describe("services · cards", () => {
  it("draws six cards at most", () => {
    const many = Array.from({ length: 9 }, (_, i) => ({ ...demoSalon.services[0]!, id: `s${i}`, name: `Service ${i}` }));
    render(<ServicesSection variant="cards" title="Services" services={many} chooseLabel="Choose" popularLabel="Popular" />);
    expect(screen.getAllByRole("article")).toHaveLength(6);
  });
});

describe("gallery", () => {
  it("shows fewer tiles when it runs out of photos, never a repeat", () => {
    const { container } = render(<GallerySection variant="mosaic" title="Photos" label="Photos" photos={demoSalon.photos.slice(0, 3)} />);
    expect(container.querySelectorAll("img")).toHaveLength(3);
  });

  it("holds twelve photos at most", () => {
    const many = Array.from({ length: 20 }, (_, i) => ({ id: `p${i}`, photo: { src: `/p${i}.jpg`, alt: `p${i}` } }));
    const { container } = render(<GallerySection variant="filmstrip" title="Photos" label="Photos" photos={many} />);
    expect(container.querySelectorAll("img")).toHaveLength(12);
  });

  it("hangs the wall the same way every time (no random: no hydration mismatch)", async () => {
    const { wallLayout } = await import("./gallery");
    expect(wallLayout(7)).toEqual(wallLayout(7));
    for (const p of wallLayout(11)) {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(100);
    }
  });
});

describe("booking", () => {
  it("lists the next free times as links, and says so when there are none", () => {
    const { rerender } = render(<BookingSection label="Next free times" times={demoSalon.times} href="#book" actionLabel="All times" />);
    expect(screen.getAllByRole("link")).toHaveLength(5);
    rerender(<BookingSection label="Next free times" times={[]} emptyLabel="Nothing free this week" href="#book" actionLabel="All times" />);
    expect(screen.getByText("Nothing free this week")).toBeTruthy();
  });

  it("strip: with no time and no empty label it draws nothing, never an empty box (krizaka-internal#7386)", () => {
    const { container } = render(<BookingSection label="Next free times" times={[]} href="#book" actionLabel="Book" />);
    expect(container.innerHTML).toBe("");
  });

  it("sticky: says the next free time at the left of the action, on one row (krizaka-internal#7386)", async () => {
    const { container } = render(<BookingSection variant="sticky" label="Book" href="#book" actionLabel="Book" nextTime={{ id: "t", label: "Monday 9:30 am", href: "#t" }} nextTimeLabel="Next free time" />);
    const text = container.textContent!;
    expect(text.indexOf("Next free time")).toBeLessThan(text.indexOf("Monday 9:30 am"));
    expect(text.indexOf("Monday 9:30 am")).toBeLessThan(text.lastIndexOf("Book"));
    expect(screen.getByRole("link", { name: "Book" }).className.split(" ")).not.toContain("w-full");
    expect(await axeViolations(container)).toEqual([]);
  });

  it("sticky: without a next time the action keeps the whole width", () => {
    render(<BookingSection variant="sticky" label="Book" href="#book" actionLabel="Book" />);
    expect(screen.getByRole("link", { name: "Book" }).className.split(" ")).toContain("w-full");
  });
});

describe("visit · the areas in words (krizaka-internal#7387)", () => {
  const areas = ["Saint-Henri", "Griffintown", "Pointe-Saint-Charles"];

  it("draws the names as one list in every variant, before the map", async () => {
    for (const variant of ["card", "map", "split"] as const) {
      const { container, unmount } = render(<VisitSection variant={variant} title="Areas served" {...hoursProps(demoPets)} map={mapProps} areas={areas} areasLabel="Areas" />);
      const list = screen.getByRole("list", { name: "Areas" });
      expect(within(list).getAllByRole("listitem").map((li) => li.textContent), variant).toEqual(areas);
      const button = screen.queryByRole("button", { name: "Show the map" });
      if (button) {
        expect(list.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING, variant).toBeTruthy();
      }
      expect(await axeViolations(container)).toEqual([]);
      unmount();
    }
  });

  it("keeps the product's own check under the names, before the map, in every variant (krizaka-internal#8240)", () => {
    for (const variant of ["card", "map", "split"] as const) {
      const { container, unmount } = render(<VisitSection variant={variant} title="Areas served" {...hoursProps(demoPets)} areas={areas} areasLabel="Areas" areasCheck={<label>Postal code<input /></label>} map={{ ...mapProps, places: [], areas: [{ name: "Saint-Henri", center: [-73.59, 45.477], radiusMeters: 800 }] }} />);
      const check = screen.getByRole("textbox", { name: "Postal code" });
      expect(screen.getByRole("list", { name: "Areas" }).compareDocumentPosition(check) & Node.DOCUMENT_POSITION_FOLLOWING, variant).toBeTruthy();
      const frame = container.querySelector("[data-map-frame]");
      expect(Boolean(frame), variant).toBe(variant !== "card");
      if (frame) {
        expect(check.compareDocumentPosition(frame) & Node.DOCUMENT_POSITION_FOLLOWING, variant).toBeTruthy();
      }
      unmount();
    }
  });

  it("map: with names and no place to draw, it says the areas and holds no map and no hours", () => {
    render(<VisitSection variant="map" title="Areas served" {...hoursProps(demoPets)} areas={areas} areasLabel="Areas" />);
    expect(screen.getByRole("list", { name: "Areas" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Show the map" })).toBeNull();
    expect(document.querySelector("details")).toBeNull();
  });
});

describe("booking · closing", () => {
  const photo = { src: "/p.webp", alt: "The chair", srcSet: "/p-480.webp 480w" };
  const nextTime = { id: "t1", label: "Tomorrow 9 am", href: "#t1" };
  const base = { variant: "closing" as const, label: "Book", title: "Ready when you are", href: "#book", actionLabel: "Book" };

  it("is a section named by its h2, with the photo in a fixed box, lazy", () => {
    const { container } = render(<BookingSection {...base} photo={photo} nextTime={nextTime} nextTimeLabel="Next free time" secondary={{ label: "Call", href: "tel:+15145550100" }} />);
    expect(screen.getByRole("region", { name: "Ready when you are" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Ready when you are" })).toBeTruthy();
    expect(container.querySelector("[data-shop-photo]")!.getAttribute("data-ratio")).toBe("4/3");
    expect(container.querySelector("img")!.getAttribute("loading")).toBe("lazy");
    expect(container.querySelector("img")!.getAttribute("fetchpriority")).toBeNull();
  });

  it("shows the next free time as a text link, the primary « Book » and the secondary action", () => {
    render(<BookingSection {...base} nextTime={nextTime} secondary={{ label: "Call", href: "tel:+15145550100" }} />);
    expect(screen.getByRole("link", { name: "Tomorrow 9 am" }).getAttribute("href")).toBe("#t1");
    expect(screen.getByRole("link", { name: "Book" }).getAttribute("href")).toBe("#book");
    expect(screen.getByRole("link", { name: "Call" })).toBeTruthy();
  });

  it("without a free time or a photo: the title and the primary alone, never an empty box", () => {
    const { container } = render(<BookingSection {...base} mark={<svg data-testid="mark" />} />);
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(container.querySelector("[aria-hidden]")!.querySelector("[data-testid=mark]")).toBeTruthy();
    expect(container.querySelector("[data-shop-photo]")).toBeNull();
  });

  it("holds no client code: it renders to static markup", async () => {
    const { renderToStaticMarkup } = await import("react-dom/server");
    const html = renderToStaticMarkup(<BookingSection {...base} photo={photo} nextTime={nextTime} />);
    expect(html).toContain("Tomorrow 9 am");
    expect(html).not.toMatch(/<script/i);
  });

  it("has no axe violation, with and without a photo", async () => {
    const { container, rerender } = render(<BookingSection {...base} photo={photo} nextTime={nextTime} secondary={{ label: "Call", href: "tel:+15145550100" }} />);
    expect(await axeViolations(container)).toEqual([]);
    rerender(<BookingSection {...base} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("hero", () => {
  it("keeps the name as the h1 and the first image at high priority in a fixed box", () => {
    for (const variant of ["poster", "split", "banner"] as const) {
      const { container, unmount } = render(<HeroSection variant={variant} title="Salon" cover={demoSalon.cover} />);
      expect(screen.getByRole("heading", { level: 1, name: "Salon" })).toBeTruthy();
      expect(container.querySelector("img")!.getAttribute("fetchpriority")).toBe("high");
      expect(container.querySelector("img")!.getAttribute("loading")).toBeNull();
      unmount();
    }
  });
});

describe("third parties load on a click, never before (Law 25)", () => {
  const noThirdParty = (html: string) => {
    expect(html).not.toMatch(/<iframe/i);
    expect(html).not.toMatch(/tiktok\.com\/embed|youtube\.com\/embed|instagram\.com\/(p|reel)\/[^"]*embed|<script[^>]+(tiktok|instagram|youtube)/i);
  };

  it("video · tv and video · shorts hold no frame and no platform script before the click", async () => {
    for (const variant of ["tv", "shorts"] as const) {
      const { container, unmount } = render(<VideoSection variant={variant} title="Reels" reels={[reel]} playLabels={play} />);
      // The television is drawn once its file is there: read the page with it, not with its empty box.
      expect(await screen.findByRole("button", { name: "Load TikTok and play" })).toBeTruthy();
      noThirdParty(container.innerHTML);
      unmount();
    }
  });

  it("social · facade holds no frame before the click, social · links are plain anchors with no referrer", () => {
    const facade = render(<SocialSection variant="facade" title="Follow us" links={[{ id: "a", platform: "tiktok", url: reel.url }]} playLabels={play} />);
    noThirdParty(facade.container.innerHTML);
    facade.unmount();
    const links = render(<SocialSection variant="links" title="Follow us" links={[{ id: "a", platform: "instagram", url: "https://instagram.com/salon" }]} />);
    const a = links.container.querySelector("a")!;
    expect(a.getAttribute("rel")).toBe("noopener noreferrer nofollow");
    expect(a.getAttribute("referrerpolicy")).toBe("no-referrer");
    expect(a.getAttribute("target")).toBe("_blank");
    expect(links.container.querySelector("iframe, script, img")).toBeNull();
  });

  it("visit · map draws a button and no map, and requests nothing from a map server until it is asked (a phone)", () => {
    const { container } = render(<VisitSection variant="map" title="Visit" {...hoursProps(demoSalon)} map={mapProps} />);
    noThirdParty(container.innerHTML);
    expect(container.querySelector("canvas, .maplibregl-map")).toBeNull();
    expect(screen.getByRole("button", { name: "Show the map" })).toBeTruthy();
    expect(container.innerHTML).not.toMatch(/pmtiles|b-cdn\.net\/maps/i);
  });
});

describe("reviews", () => {
  it("draws nothing under the host's minimum, in every variant", () => {
    for (const variant of ["summary-cards", "quote", "strip"] as const) {
      const { container, unmount } = render(<ReviewsSection variant={variant} title="Reviews" summary={{ ...summary, count: 3 }} reviews={reviewList} />);
      expect(container.innerHTML, variant).toBe("");
      unmount();
    }
    const { container } = render(<ReviewsSection title="Reviews" summary={{ ...summary, count: 3 }} minCount={2} reviews={reviewList} />);
    expect(container.querySelector("section")).toBeTruthy();
  });

  it("draws the first review as one quote, and the score in words for a screen reader", () => {
    render(<ReviewsSection variant="quote" title="Reviews" summary={summary} reviews={reviewList} />);
    expect(screen.getByText(/The best blow-dry/)).toBeTruthy();
    expect(screen.queryByText(/Jade listened/)).toBeNull();
  });
});

describe("bulletin", () => {
  const flyers = [
    { id: "new", text: "New: beard care", until: "2026-12-01" },
    { id: "old", text: "Black Friday", until: "2026-11-27" },
    { id: "gone", text: "Summer hours", until: "2026-08-31" },
    { id: "keep", text: "Gift cards" },
    { id: "extra", text: "A fourth one" },
  ];

  it("takes a flyer down after its last day (inclusive), keeps the others, three at most", () => {
    expect(liveFlyers(flyers, "2026-10-27").map((f) => f.id)).toEqual(["new", "old", "keep"]);
    expect(liveFlyers(flyers, "2026-11-27").map((f) => f.id)).toEqual(["new", "old", "keep"]);
    expect(liveFlyers(flyers, "2026-11-28").map((f) => f.id)).toEqual(["new", "keep", "extra"]);
    render(<BulletinSection title="News" today="2026-10-27" flyers={flyers} />);
    expect(screen.queryByText("Summer hours")).toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("draws nothing when every flyer has expired, and the banner is one line of text, never an image", () => {
    const { container, rerender } = render(<BulletinSection title="News" today="2027-01-01" flyers={flyers.slice(0, 3)} />);
    expect(container.innerHTML).toBe("");
    rerender(<BulletinSection variant="banner" title="News" today="2026-10-27" flyers={flyers} />);
    expect(container.querySelector("img, svg, picture, video")).toBeNull();
    expect(container.textContent).toBe("New: beard care");
  });
});

describe("faq", () => {
  it("is native details, with the FAQPage JSON-LD of the same answers", () => {
    const questions = [{ id: "q1", question: "Do I need to book?", answer: "Yes, online." }, { id: "q2", question: "Can I </script> cancel?", answer: "Up to 24 h before." }];
    const { container } = render(<FaqSection title="Questions" questions={questions} />);
    expect(container.querySelectorAll("details")).toHaveLength(2);
    const json = container.querySelector("script[type='application/ld+json']")!.textContent!;
    const data = JSON.parse(json);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [q.name, q.acceptedAnswer.text])).toEqual(questions.map((q) => [q.question, q.answer]));
    expect(json).not.toContain("</script>");
    expect(faqJsonLd([])).toContain("FAQPage");
  });
});

describe("a whole page", () => {
  it("is one document: one h1, one h2 per section, unique landmarks, no axe violation", async () => {
    const { container } = render(<ShopPageExample />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    const h2 = [...container.querySelectorAll("h2")].map((h) => h.textContent);
    expect(new Set(h2).size).toBe(h2.length);
    const photos = [...container.querySelectorAll("img")].map((i) => i.getAttribute("src"));
    expect(new Set(photos).size, "a photo twice on one page").toBe(photos.length);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("shop sections follow their container, not the window (#7385)", () => {
  const windowVariant = /(?<![\w@-])(?:sm|md|lg|xl|2xl):/;

  it("no shop section source holds a window variant (sm: md: lg: xl:)", () => {
    const dir = join(process.cwd(), "src/shop");
    const files = (readdirSync(dir, { recursive: true }) as string[])
      .filter((f) => /\.tsx$/.test(f) && !/\.(test|stories)\.tsx$/.test(f));
    const offenders = files.filter((f) => windowVariant.test(readFileSync(join(dir, f), "utf8")));
    expect(offenders, `window variant in: ${offenders.join(", ")}`).toEqual([]);
  });

  it("each section is a size container", () => {
    const css = readFileSync(join(process.cwd(), "src/blocks.css"), "utf8");
    expect(css).toMatch(/\.kz-shop-section\s*\{[^}]*container-type:\s*inline-size/);
  });
});

describe("hero · identity (krizaka-internal#8246)", () => {
  const answers = [
    { id: "where", term: "Where", value: "At your door", details: "Saint-Henri, Griffintown" },
    { id: "much", term: "How much", value: "From $18" },
    { id: "when", term: "When", value: "Monday, 9:30 am" },
  ];

  it.each([
    ["Pattes de Saint-Henri", "PS"],
    ["Le Salon du Coin", "SC"],
    ["Cèdre & Ciseaux", "CC"],
    ["les Écuries et la Forge", "ÉF"],
    ["Zen", "Z"],
    ["Le La", "LL"],
    // What an apostrophe joins is a small word too, straight or curly: the name starts after it.
    ["L'Atelier d'Élise", "AÉ"],
    ["L’Atelier d’Élise", "AÉ"],
    ["Qu’est-ce qu'Oscar", "EO"],
    ["Quai d'en face", "QE"],
  ])("the initials of « %s » are %s", (name, initials) => {
    expect(initialsOf(name)).toBe(initials);
  });

  it("with no cover: the band is the shop's initials and no image is requested", () => {
    const { container } = render(<HeroSection variant="identity" title="Pattes de Saint-Henri" />);
    const band = container.querySelector("[data-band=initials]")!;
    expect(band.querySelector("[data-initials=PS]")!.className).toContain("after:content-[attr(data-initials)]");
    // A drawing, pale on purpose: drawn by the style sheet, it is no text to read, to select or to measure.
    expect(band.textContent).toBe("");
    expect(container.querySelectorAll("img, image, video, source, [style*='url(']")).toHaveLength(0);
  });

  it("with no logo: the mark is the same initials on the accent-soft surface, with a cover too; a logo takes its place", () => {
    const { container, rerender } = render(<HeroSection variant="identity" title="Pattes de Saint-Henri" cover={demoPets.cover} />);
    const mark = () => container.querySelector("[data-mark]")!;
    expect(mark().textContent).toBe("PS");
    expect(mark().firstElementChild!.className).toContain("bg-accent-soft");
    expect(mark().querySelector("img")).toBeNull();
    rerender(<HeroSection variant="identity" title="Pattes de Saint-Henri" cover={demoPets.cover} mark={<img src="/logo.svg" alt="" />} />);
    expect(mark().textContent).toBe("");
    expect(mark().querySelector("img")!.getAttribute("src")).toBe("/logo.svg");
    // « No logo », however the page says it: never an empty tile.
    for (const none of [false, "", null]) {
      rerender(<HeroSection variant="identity" title="Pattes de Saint-Henri" mark={none} />);
      expect(mark().textContent).toBe("PS");
      expect(mark().firstElementChild!.className).toContain("bg-accent-soft");
    }
  });

  it("each answer is a dt / dd pair, three at most, and a row with no value is not drawn", async () => {
    const { container, rerender } = render(<HeroSection variant="identity" title="Pattes" answers={answers} />);
    const pairs = () => [...container.querySelectorAll("dl > div")].map((row) => [...row.children].map((el) => `${el.tagName}:${el.textContent}`));
    expect(pairs()).toEqual([
      ["DT:Where", "DD:At your doorSaint-Henri, Griffintown"],
      ["DT:How much", "DD:From $18"],
      ["DT:When", "DD:Monday, 9:30 am"],
    ]);
    expect(await axeViolations(container)).toEqual([]);
    rerender(<HeroSection variant="identity" title="Pattes" answers={[answers[0]!, { id: "much", term: "How much" }]} />);
    expect(pairs()).toHaveLength(1);
    rerender(<HeroSection variant="identity" title="Pattes" answers={[{ id: "much", term: "How much" }]} />);
    expect(container.querySelector("dl")).toBeNull();
    rerender(<HeroSection variant="identity" title="Pattes" answers={[...answers, { id: "4", term: "Why", value: "No" }]} />);
    expect(pairs()).toHaveLength(3);
  });

  it("says the open state and the score as text, the score leading to the reviews", async () => {
    const { container } = render(<HeroSection variant="identity" title="Pattes" status={{ open: false, label: "Closed", detail: "opens Monday at 9 am" }} score={{ value: "4.5", label: "8 verified reviews", href: "#reviews" }} />);
    expect(screen.getByText("Closed").parentElement!.textContent).toBe("Closed · opens Monday at 9 am");
    expect(screen.getByRole("link", { name: "4.5 · 8 verified reviews" }).getAttribute("href")).toBe("#reviews");
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("policies · steps (krizaka-internal#8247)", () => {
  it("draws an ordered list of the three steps and a description list of the three rules", async () => {
    const { container } = render(<PoliciesSection variant="steps" title="How it goes" items={rules} steps={steps} />);
    expect(container.querySelectorAll("ol > li")).toHaveLength(3);
    // Safari takes a list whose style is `none` away from VoiceOver; an empty marker hides the numbers and keeps the list.
    expect(container.querySelector("ol")!.className).toContain("[list-style-type:'']");
    expect(container.querySelector("ol")!.className).not.toContain("list-none");
    expect(container.querySelectorAll("dl dt")).toHaveLength(3);
    expect(container.querySelectorAll("dl dd")).toHaveLength(3);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("with no step, draws the rules exactly as `inline` does", () => {
    // The heading's id is React's own: the rest is compared to the letter.
    const drawn = (section: React.ReactElement) => render(section).container.innerHTML.replaceAll(/_r_\w+_/g, "");
    expect(drawn(<PoliciesSection variant="steps" title="Policies" items={rules} />)).toBe(drawn(<PoliciesSection title="Policies" items={rules} />));
    expect(drawn(<PoliciesSection title="Policies" items={rules} steps={steps} />)).toBe(drawn(<PoliciesSection title="Policies" items={rules} />));
  });

  it("with neither a step nor a rule, renders nothing; with steps alone, the steps", () => {
    expect(render(<PoliciesSection variant="steps" title="How it goes" items={[]} />).container.innerHTML).toBe("");
    const { container } = render(<PoliciesSection variant="steps" title="How it goes" items={[]} steps={steps} />);
    expect(container.querySelector("ol")).toBeTruthy();
    expect(container.querySelector("dl")).toBeNull();
  });
});

describe("the booking card beside the page (krizaka-internal#8245)", () => {
  const card = (
    <BookingCard label="Book at Pattes" nextTime="Monday 9:30" nextTimeLabel="Next free time" price="From $18" href="#services" actionLabel="Book" phone={{ label: "Call 514-555-0100", href: "tel:5145550100" }} hours={demoPets.hours} hoursLabel="Hours" today="5" status={{ open: false, label: "Closed", detail: "opens Monday" }} note="Free cancellation up to 24 h before." />
  );

  it("says when, how much, one primary action, the phone, the week with today marked and the rule", async () => {
    const { container } = render(<main>{card}</main>);
    const region = within(screen.getByRole("region", { name: "Book at Pattes" }));
    const told = region.getByText("Monday 9:30").closest("section")!.textContent!;
    const order = ["Next free time", "Monday 9:30", "From $18", "Book", "Call 514-555-0100", "Hours", "Closed · opens Monday", "Free cancellation"].map((words) => told.indexOf(words));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(order).not.toContain(-1);
    expect(region.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["#services", "tel:5145550100"]);
    const days = within(region.getByRole("list", { name: "Hours" })).getAllByRole("listitem");
    expect(days).toHaveLength(7);
    expect(days.filter((day) => day.getAttribute("aria-current") === "date").map((day) => day.textContent)).toEqual(["Fri7 am – 7 pm"]);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("draws no title, no rule and no empty line for what the shop does not have", () => {
    const { container } = render(<BookingCard label="Book" href="#services" actionLabel="Book" />);
    expect(container.textContent).toBe("Book");
    expect(container.querySelector("hr, h2, ul, p")).toBeNull();
  });

  it("draws the week without an empty title when the product names none", async () => {
    const { container } = render(<main><BookingCard label="Book" href="#services" actionLabel="Book" hours={demoPets.hours} /></main>);
    expect(within(container).getAllByRole("listitem")).toHaveLength(7);
    expect(container.querySelector("h2")).toBeNull();
    expect(container.querySelector("div:empty")).toBeNull();
    expect(await axeViolations(container)).toEqual([]);
  });

  it.each(["identity", "poster", "split", "banner", "tv"] as const)("hero · %s: its actions are marked, so the page does not say them twice beside the card", (variant) => {
    const { container } = render(<HeroSection variant={variant} title="Pattes" actions={<a href="#services">Book</a>} />);
    expect(container.querySelector("[data-hero-actions]")!.textContent).toBe("Book");
    expect(render(<HeroSection variant={variant} title="Pattes" />).container.querySelector("[data-hero-actions]")).toBeNull();
  });

  it("when the card says every answer, the hero's own list is marked whole: no empty box beside the card", () => {
    const answers = [{ id: "when", term: "When", value: "Monday 9:30", onCard: true }];
    const marked = (list: typeof answers | { id: string; term: string; value: string }[]) => render(<HeroSection variant="identity" title="Pattes" answers={list} />).container.querySelector("dl")!.hasAttribute("data-on-card");
    expect(marked(answers)).toBe(true);
    expect(marked([{ id: "where", term: "Where", value: "At your door" }, ...answers])).toBe(false);
  });

  it("ShopFrame puts it after the page's own content, and without it draws the page as before", () => {
    const { container, rerender } = render(<ShopFrame aside={card}><p>The page</p></ShopFrame>);
    const frame = container.firstElementChild!;
    expect(frame.hasAttribute("data-aside")).toBe(true);
    expect([...frame.children].map((el) => el.className)).toEqual(["kz-shop-main", "kz-shop-beside"]);
    rerender(<ShopFrame><p>The page</p></ShopFrame>);
    expect(container.innerHTML).toBe('<div data-density="compact" class="kz-shop"><p>The page</p></div>');
  });

  it("what the card says is marked, so the page does not say it twice beside it: the hero's actions, the next time, the week", () => {
    const { container } = render(
      <ShopFrame aside={card}>
        <HeroSection variant="identity" title="Pattes" answers={[{ id: "where", term: "Where", value: "At your door" }, { id: "when", term: "When", value: "Monday 9:30", onCard: true }]} actions={<a href="#services">Book</a>} />
        <HoursSection title="Hours" days={demoPets.hours} today="5" />
      </ShopFrame>,
    );
    expect(container.querySelector("[data-on-card]")!.textContent).toBe("WhenMonday 9:30");
    expect(container.querySelectorAll("[data-on-card]")).toHaveLength(1);
    expect(container.querySelector("[data-hero-actions]")).toBeTruthy();
    expect(container.querySelector("[data-narrow] li[aria-current]")!.textContent).toContain("Fri");
    const css = readFileSync(join(process.cwd(), "src/blocks.css"), "utf8");
    const rule = /@media \(min-width: 64rem\) \{\s*\.kz-shop\[data-aside\] \{[\s\S]*?\n\}/.exec(css)![0];
    expect(rule).toMatch(/:is\(\[data-hero-actions\], \[data-on-card\], \[data-narrow\], \[data-variant="sticky"\]\) \{ display: none; \}/);
  });
});

describe("the base page's cards (krizaka-internal#8243)", () => {
  const photos = (n: number) => demoPets.photos.slice(0, n);
  const tiles = (n: number) => render(<GallerySection variant="tiles" title="Photos" label="Photos" photos={photos(n)} />).container;

  it("gallery · tiles draws as many tiles as photos, the first large when the count is odd, and nothing with none", () => {
    for (const n of [1, 2, 3, 4, 5]) {
      const drawn = [...tiles(n).querySelectorAll("li")];
      expect(drawn).toHaveLength(n);
      expect(drawn[0]!.className.includes("col-span-2"), `${n} photos`).toBe(n % 2 === 1);
    }
    expect(tiles(0).innerHTML).toBe("");
  });

  it("gallery · tiles asks for a photo as wide as its column: the browser measures it, or takes it from the widest page: one, two or three to a row", () => {
    const wide = (n: number) => photos(n).map((p) => ({ ...p, photo: { ...p.photo, srcSet: `${p.photo.src} 800w` } }));
    const sizes = (n: number) => [...new Set([...render(<GallerySection variant="tiles" title="Photos" label="Photos" photos={wide(n)} />).container.querySelectorAll("img")].map((img) => img.getAttribute("sizes")))];
    expect(sizes(1)).toEqual(["auto, (min-width: 72rem) 72rem, (min-width: 40rem) 100vw, 100vw"]);
    expect(sizes(2)).toEqual(["auto, (min-width: 72rem) 36rem, (min-width: 40rem) 50vw, 50vw"]);
    expect(sizes(4)).toEqual(sizes(2));
    expect(sizes(3)).toEqual(["auto, (min-width: 72rem) 24rem, (min-width: 40rem) 33vw, 100vw", "auto, (min-width: 72rem) 24rem, (min-width: 40rem) 33vw, 50vw"]);
  });

  it.each(["mosaic", "filmstrip", "wall", "grid", "tiles"] as const)("gallery · %s: with no photo no empty section is drawn", (variant) => {
    expect(render(<GallerySection variant={variant} title="Photos" label="Photos" photos={[]} />).container.innerHTML).toBe("");
  });

  it("services · menu says what is included only when asked, one line each", () => {
    const services = [{ id: "a", name: "Work session", price: "$150", included: ["A written report", "A recording"], href: "#a" }];
    const menu = (showIncluded?: boolean) => render(<ServicesSection title="Services" services={services} showIncluded={showIncluded} chooseLabel="Choose" popularLabel="Popular" />).container;
    expect(menu().textContent).not.toContain("A written report");
    expect([...menu(true).querySelectorAll("li li")].map((li) => li.textContent)).toEqual(["A written report", "A recording"]);
  });

  it("story · card says who speaks and what they do", () => {
    render(<StorySection variant="card" title="Who comes" body="I walk dogs." owner={{ name: "Léa", role: "Walker and owner" }} actions={<a href="tel:5145550100">Call</a>} />);
    expect(screen.getByText("Léa")).toBeTruthy();
    expect(screen.getByText("Walker and owner")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Call" })).toBeTruthy();
  });

  it("reviews · cards says each rating in words and draws nothing under the host's minimum", () => {
    const { container } = render(<ReviewsSection variant="cards" title="Reviews" summary={summary} reviews={reviewList} />);
    expect(within(container).getAllByText("5 out of 5")).toHaveLength(2);
    expect(container.querySelectorAll("figure")).toHaveLength(2);
    expect(render(<ReviewsSection variant="cards" title="Reviews" summary={{ ...summary, count: 2 }} reviews={reviewList} />).container.innerHTML).toBe("");
  });

  it("reviews · cards keeps the owner's public answer, under the review it answers", async () => {
    const answered = [{ ...reviewList[0]!, reply: { label: "The shop's answer", author: "Maude", text: "Thank you!" } }, reviewList[1]!];
    const { container } = render(<main><ReviewsSection variant="cards" title="Reviews" summary={summary} reviews={answered} /></main>);
    const replies = [...container.querySelectorAll(".kz-review-reply")];
    expect(replies.map((el) => el.textContent)).toEqual(["The shop's answer · MaudeThank you!"]);
    expect(replies[0]!.closest("figure")).toBeNull();
    // The client's own line breaks, as `summary-cards` keeps them.
    expect(container.querySelector("blockquote")!.classList.contains("whitespace-pre-wrap")).toBe(true);
    expect(replies[0]!.parentElement!.textContent).toContain(reviewList[0]!.text);
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe("a page an owner saved keeps drawing as saved (krizaka-internal#8243)", () => {
  it("petsJournal: the split hero, the wall, the menu, the television and the closing call, in this order", () => {
    const parsed = parseShopPage(structuredClone(savedPetsJournal));
    if (!parsed.ok) {
      throw new Error(JSON.stringify(parsed.issues));
    }
    const { container } = render(
      <ShopFrame preset={parsed.page.preset.id} density={parsed.page.density}>
        {parsed.page.sections.map((s) => <div key={s.key} data-shop-key={s.key}>{renderers[s.type]![s.variant]!(demoPets)}</div>)}
      </ShopFrame>,
    );
    const drawn = [...container.querySelectorAll("[data-shop-key]")].map((el) => [el.getAttribute("data-shop-key"), el.querySelector("[data-variant]")!.getAttribute("data-variant")]);
    expect(drawn).toEqual([["s_hero", "split"], ["s_wall", "wall"], ["s_services", "menu"], ["s_tv", "tv"], ["s_book", "panel"]]);
    expect(container.querySelectorAll("[data-shop-key='s_wall'] img")).toHaveLength(demoPets.photos.length);
    expect(container.querySelector("[data-shop-key='s_tv'] :is(.kz-rtv, [data-tv-box])")).toBeTruthy();
    expect(container.firstElementChild!.getAttribute("data-shop-preset")).toBe("pets-carnet");
  });
});
