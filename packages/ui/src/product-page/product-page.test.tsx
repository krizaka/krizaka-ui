import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { fireEvent, render, screen } from "@testing-library/react";

import Bands from "../../registry/examples/product-page/bands";
import Fixture from "../../registry/examples/product-page/fixture";
import Footer from "../../registry/examples/product-page/footer";
import Hero from "../../registry/examples/product-page/hero";
import SceneNote from "../../registry/examples/product-page/scene-note";
import Scenes from "../../registry/examples/product-page/scenes";
import { axeViolations } from "../test/axe";
import { CahierSheet, ClosingBand, ProductPage, type ProductScene, SceneList } from "./index";

const base: ProductScene = { id: "a", title: "A", device: "none", poster: "p.jpg", sources: { mp4: "a.mp4" }, width: 16, height: 9 };

function stubMotion(reduced: boolean, phone = false) {
  vi.stubGlobal("matchMedia", (media: string) => ({ matches: (reduced && media.includes("reduce")) || (phone && media.includes("max-width")), media, addEventListener() {}, removeEventListener() {} }));
}

const phoneScene: ProductScene = {
  ...base,
  id: "p",
  device: "browser",
  poster: "desktop.jpg",
  sources: { mp4: "desktop.mp4" },
  phone: { poster: "phone.jpg", sources: { mp4: "phone.mp4" }, width: 9, height: 19, alt: "The phone recording" },
};
const requested = (root: HTMLElement) => [...root.querySelectorAll("img, source, video")].map((n) => n.getAttribute("src") ?? n.getAttribute("poster") ?? "");

afterEach(() => vi.unstubAllGlobals());

describe("ProductPage", () => {
  it("assembles a fixture product from data only: one h1, the moment, the story, the demo, the scenes, the limits, the closing, the footer", async () => {
    stubMotion(false);
    const { container } = render(<Fixture />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("figure", { name: "A fictional lease, read, one clause found" })).toBeTruthy();
    expect(screen.getByRole("region", { name: "How a lease is checked" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "A deposit of two months of rent.", pressed: true })).toBeTruthy();
    expect(container.querySelectorAll(".kz-pp-scene")).toHaveLength(2);
    expect(screen.getByRole("region", { name: "What it does not do" })).toBeTruthy();
    expect(screen.getByRole("contentinfo")).toBeTruthy();
    expect(container.querySelector(".kz-pp")?.classList.contains("brand-verikora")).toBe(true);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("a scene with no device frame renders its recording alone, and the default stays framed", () => {
    const { container } = render(<Scenes />);
    const rows = container.querySelectorAll(".kz-pp-scene");
    expect(rows[0]?.querySelector("[data-device='browser']")).not.toBeNull();
    expect(rows[2]?.querySelector("[data-device='none']")).not.toBeNull();
    expect(rows[2]?.querySelector(".kz-pp-device [class*='rounded-xl']")).toBeNull();
    expect(rows[2]?.querySelector("img")).not.toBeNull();
  });

  it("a scene passes its frameTitle and its width/height ratio to the frame, the media filling the screen", () => {
    const { container } = render(<Scenes />);
    const frame = container.querySelector(".kz-pp-scene [data-device='browser']");
    expect(frame?.querySelector("[data-frame-field]")).not.toBeNull();
    const screenEl = frame?.querySelector("[data-frame-screen]") as HTMLElement;
    expect(screenEl.style.aspectRatio).not.toBe("");
    expect(screenEl.firstElementChild?.className).toContain("absolute inset-0");
  });

  it("a scene's frameTitle is the browser's address", () => {
    const base = { id: "a", title: "A", device: "browser" as const, poster: "/p.webp", sources: { webm: "/a.webm" }, width: 300, height: 200 };
    const { container } = render(<SceneList scenes={[{ ...base, frameTitle: "app.verikora.com" }]} />);
    expect(container.querySelector("[data-frame-field]")?.textContent).toBe("app.verikora.com");
  });

  it("a scene with device none is shown alone, with its own ratio and no frame", () => {
    const scene = { id: "n", title: "N", device: "none" as const, poster: "/p.webp", sources: { webm: "/a.webm" }, width: 300, height: 200 };
    const { container } = render(<SceneList scenes={[scene]} />);
    expect(container.querySelector("[data-frame-screen]")).toBeNull();
    expect(container.querySelector(".kz-pp-device [style*='aspect-ratio']")).not.toBeNull();
  });

  it("the scene line is capped at 32ch", () => {
    const css = readFileSync(join(__dirname, "../product-page.css"), "utf8");
    expect(css).toMatch(/\.kz-pp-scene-text p \{[^}]*max-width: 32ch/);
  });

  it("a scene's alt text is rendered on its media; without it the still stays decorative", () => {
    const { container } = render(<Scenes />);
    expect(screen.getByRole("img", { name: "The binder lists every document of the file." })).toBeTruthy();
    const rows = container.querySelectorAll(".kz-pp-scene");
    expect(rows[1]?.querySelector("img")?.getAttribute("alt")).toBe("");
  });

  it("a scene puts its pause control at the bottom end, described by its own heading, and wraps an alt media in a figure", () => {
    stubMotion(false);
    const { container } = render(<SceneList scenes={[{ ...base, id: "one", alt: "A clip" }, { ...base, id: "two", title: "B" }]} />);
    const rows = container.querySelectorAll(".kz-pp-scene");
    rows.forEach((row) => {
      const button = row.querySelector("button")!;
      expect(button.className).toMatch(/\bbottom-3\b/);
      expect(button.getAttribute("aria-describedby")).toBe(row.querySelector("h2")!.id);
    });
    expect(rows[0]?.querySelector("figure")).not.toBeNull();
    expect(rows[1]?.querySelector("figure")).toBeNull();
  });

  it("draws only the parts it is given: no story, no demo, no scenes, no footer without their data", () => {
    stubMotion(false);
    const { container } = render(
      <ProductPage data={{ hero: { title: "Hello", primary: { href: "#a", label: "Start" } }, closing: { title: "Start now", action: { href: "#a", label: "Start" } } }} />,
    );
    expect(container.querySelector(".kz-story, .kz-clause, .kz-pp-scene, .kz-pp-limits, footer, figure")).toBeNull();
    expect(container.querySelector(".kz-pp-hero-grid")?.hasAttribute("data-split")).toBe(false);
  });

  it("is still under reduced motion: the story is its last plate", () => {
    stubMotion(true);
    const { container } = render(<Fixture />);
    expect(container.querySelector(".kz-story")?.getAttribute("data-tier")).toBe("still");
    expect(container.querySelector(".kz-story-stage")?.getAttribute("data-cues")).toBe("arrive read light attach decide");
    expect(container.querySelector(".kz-pp-hero .kz-depth")).toBeNull();
  });
});

describe("a scene's phone version", () => {
  it("at 390 px uses the phone poster and sources in the phone frame and requests no desktop file", () => {
    stubMotion(false, true);
    const { container } = render(<SceneList scenes={[phoneScene]} />);
    const urls = requested(container).join(" ");
    expect(urls).toContain("phone.jpg");
    expect(urls).toContain("phone.mp4");
    expect(urls).not.toContain("desktop");
    expect(container.querySelector("[data-device='phone']")).not.toBeNull();
    expect(container.querySelector("[data-frame-field]")).toBeNull();
    expect(screen.getByRole("img", { name: "The phone recording" })).toBeTruthy();
  });

  it("at 768 and 1440 px uses the desktop version and requests no phone file", () => {
    stubMotion(false, false);
    const { container } = render(<SceneList scenes={[phoneScene]} />);
    const urls = requested(container).join(" ");
    expect(urls).toContain("desktop.jpg");
    expect(urls).toContain("desktop.mp4");
    expect(urls).not.toContain("phone");
    expect(container.querySelector("[data-frame-field]")).not.toBeNull();
    expect(container.querySelector(".kz-pp-device > [data-device='phone']")).toBeNull();
  });

  it("without a phone version the focus excerpt is used, and without either the poster alone", () => {
    stubMotion(false, true);
    const { container } = render(<SceneList scenes={[{ ...base, device: "browser", focus: { x: 0.3, y: 0.4, zoom: 2 } }, { ...base, id: "b" }]} />);
    const rows = container.querySelectorAll(".kz-pp-scene");
    expect(rows[0]?.querySelector("[data-focus]")).not.toBeNull();
    expect(rows[0]?.querySelector("[data-device='phone']")).toBeNull();
    expect(rows[1]?.querySelector("[data-focus]")).toBeNull();
    expect(requested(container).join(" ")).not.toContain("phone");
  });
});

describe("nothing moves under the pointer", () => {
  const css = readFileSync(join(import.meta.dirname, "..", "product-page.css"), "utf8");
  const rule = (selector: string) => css.split("\n").filter((l) => l.startsWith(selector)).join("\n");

  it("the hero has no pointer depth and its layers are fixed", () => {
    stubMotion(false);
    const { container } = render(<Fixture />);
    expect(container.querySelector(".kz-pp-hero .kz-depth")).toBeNull();
    const hero = container.querySelector(".kz-pp-hero") as HTMLElement;
    fireEvent.pointerMove(hero, { clientX: 400, clientY: 300 });
    expect(hero.innerHTML).not.toMatch(/--kz-px/);
    expect(hero.querySelector("[style*='--kz-px']")).toBeNull();
  });

  it("no hover, active or pointer variable changes a transform, a shadow or a scale in the page's CSS", () => {
    expect(css).not.toMatch(/--kz-p[xy]/);
    expect(css).not.toMatch(/perspective\(/);
    expect(css).not.toMatch(/\.kz-pp-[\w-]+:(hover|active)[^{]*\{[^}]*(transform|box-shadow|scale|translate)/);
    expect(rule(".kz-pp-cta")).not.toMatch(/transform|scale|translate/);
    expect(rule(".kz-pp-device")).not.toMatch(/rotate|perspective|transform/);
    expect(rule(".kz-pp-moment")).not.toMatch(/rotate|preserve-3d/);
  });

  it("every action of the page is a Button drawn as a link", () => {
    stubMotion(false);
    const { container } = render(<Fixture />);
    const actions = container.querySelectorAll(".kz-pp-actions a");
    expect(actions.length).toBeGreaterThan(0);
    for (const a of actions) {
      expect(a.getAttribute("data-variant")).not.toBeNull();
    }
  });
});

describe("the product-page blocks", () => {
  it.each([
    ["hero", Hero],
    ["scenes", Scenes],
    ["scene note", SceneNote],
    ["bands", Bands],
    ["footer", Footer],
  ])("%s renders with no axe violation", async (_name, Example) => {
    stubMotion(false);
    const { container } = render(<Example />);
    expect(await axeViolations(container)).toEqual([]);
  });

  it("puts the scene's note in a paragraph outside the aria-hidden mark, its glyph hidden", () => {
    const { container } = render(<SceneNote />);
    const note = container.querySelector("p.kz-pp-scene-note");
    expect(note?.textContent).toBe("On the Mac, in beta");
    expect(note?.closest("[aria-hidden]")).toBeNull();
    expect(note?.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector(".kz-pp-mark")?.contains(note ?? null)).toBe(false);
    expect(container.querySelectorAll(".kz-pp-scene-note")).toHaveLength(1);
  });

  it("refuses an icon that @krizaka/icons does not have, at the type level", () => {
    const scene: ProductScene = { ...base, note: { text: "x", // @ts-expect-error not an @krizaka/icons name
      icon: "not-an-icon" } };
    expect(scene.note?.text).toBe("x");
  });

  it("accepts the device glyphs of @krizaka/icons as a note icon, the type coming from the set", () => {
    const scenes = (["phone", "laptop"] as const).map((icon): ProductScene => ({ ...base, id: icon, note: { text: icon, icon } }));
    const { container } = render(<SceneList scenes={scenes} />);
    const notes = container.querySelectorAll("p.kz-pp-scene-note");
    expect([...notes].map((n) => n.textContent)).toEqual(["phone", "laptop"]);
    for (const note of notes) {
      expect(note.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("numbers each line of the sheet in the margin and marks the flagged one", () => {
    const { container } = render(<CahierSheet lines={[{ text: "one" }, { text: "two", flagged: true }]} reading />);
    expect([...container.querySelectorAll(".kz-sheet-par")].map((n) => n.textContent)).toEqual(["§1", "§2"]);
    expect(container.querySelector("[data-flag]")?.textContent).toContain("two");
  });

  it("underlines the closing's last words with the pen and names the band by its whole sentence", () => {
    render(<ClosingBand title="See it on" inked="a lease." action={<a href="#a">Go</a>} />);
    expect(screen.getByRole("region", { name: "See it on a lease." })).toBeTruthy();
    expect(screen.getByText("a lease.").className).toBe("kz-pp-ink");
  });

  it("types no product name in any block: the words are data", () => {
    const dirs = ["product-page", "story-scroll", "clause-demo", "motion-tier"].map((d) => join(import.meta.dirname, "..", d));
    for (const dir of dirs) {
      for (const file of readdirSync(dir).filter((f) => !f.includes(".test."))) {
        expect(readFileSync(join(dir, file), "utf8"), `${dir}/${file}`).not.toMatch(/verikora|sovkora|folioviv|wu-?sama/i);
      }
    }
  });
});

describe("ProductPage anchor and story breakpoint", () => {
  const page = {
    hero: { title: "T", primary: { href: "#x", label: "Go" } },
    story: { label: "Story", steps: [{ id: "a", title: "A" }], scene: { lines: [{ text: "L" }], reference: "R", decision: { title: "D", primary: "Yes", secondary: "No", stamp: "Done" } }, from: "md" as const },
    demo: { id: "demo", title: "Touch", lines: [{ id: "1", text: "Clause", finding: { verdict: "V", tone: "danger" as const, title: "F", reference: "R" } }] },
    closing: { title: "C", action: { href: "#x", label: "Go" } },
  };

  it("puts the demo's id on its section and the story's `from` on the story", () => {
    stubMotion(false);
    const { container } = render(<ProductPage data={page} />);
    expect(container.querySelector("section.kz-clause")?.id).toBe("demo");
    expect(container.querySelector("section.kz-story")?.getAttribute("data-from")).toBe("md");
  });

  it("keeps the demo anchored below the sticky header and hides a `from md` story under 48rem", () => {
    const css = readFileSync(join(import.meta.dirname, "..", "product-page.css"), "utf8");
    expect(css).toMatch(/\.kz-clause\s*\{[^}]*scroll-margin-top/);
    expect(css).toMatch(/@media \(max-width: 47\.99rem\)\s*\{\s*\.kz-story\[data-from="md"\]\s*\{\s*display: none;/);
  });
});
