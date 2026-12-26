// What the shop's stories measure in the browser, one function per thing a page promises: the text is read whole, a row
// stays in its screen, a target is large enough for a thumb. Test support, never bundled (no entry imports it).
import { expect } from "storybook/test";

const box = (el: Element) => el.getBoundingClientRect();

/** Nothing of these elements goes past the screen's edges, and the page does not scroll sideways. */
export async function expectInScreen(elements: Iterable<Element>) {
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  for (const el of elements) {
    await expect(box(el).left).toBeGreaterThanOrEqual(0);
    await expect(box(el).right).toBeLessThanOrEqual(window.innerWidth);
  }
}

/** Every line of the text lies inside `room`, and no ancestor up to it clips or shortens the text. */
export async function expectReadWhole(text: Element, room: Element) {
  const range = document.createRange();
  range.selectNodeContents(text);
  for (const line of range.getClientRects()) {
    await expect(line.left).toBeGreaterThanOrEqual(box(room).left);
    await expect(line.right).toBeLessThanOrEqual(box(room).right);
    await expect(line.bottom).toBeLessThanOrEqual(box(room).bottom);
  }
  for (let el: Element | null = text; el && el !== room; el = el.parentElement) {
    await expect(getComputedStyle(el).overflowX).toBe("visible");
  }
}

/** WCAG 2.2 AA asks 24 px; a phone's thumb needs 44 (the products' norm). */
export async function expectThumbTargets(elements: Iterable<Element>) {
  let count = 0;
  for (const el of elements) {
    count += 1;
    await expect(box(el).height).toBeGreaterThanOrEqual(44);
  }
  await expect(count).toBeGreaterThan(0);
}

/** These elements share one row: their boxes overlap vertically, and each starts after the one before it ends. */
export async function expectOneRow(...elements: readonly Element[]) {
  for (const [i, el] of elements.entries()) {
    const before = elements[i - 1];
    if (!before) {
      continue;
    }
    await expect(box(el).left).toBeGreaterThanOrEqual(box(before).right);
    await expect(Math.min(box(el).bottom, box(before).bottom)).toBeGreaterThan(Math.max(box(el).top, box(before).top));
  }
}

/** The keyboard's place is seen: `shown` draws a ring of 2 px or more, and nothing around it cuts it off (WCAG 2.4.7). */
export async function expectRingInSight(shown: Element) {
  const { outlineStyle, outlineWidth, outlineOffset } = getComputedStyle(shown);
  await expect(outlineStyle).not.toBe("none");
  await expect(parseFloat(outlineWidth)).toBeGreaterThanOrEqual(2);
  const reach = parseFloat(outlineWidth) + parseFloat(outlineOffset);
  for (let el = shown.parentElement; el; el = el.parentElement) {
    if (getComputedStyle(el).overflowX !== "visible") {
      await expect(box(el).left).toBeLessThanOrEqual(box(shown).left - reach);
      await expect(box(el).right).toBeGreaterThanOrEqual(box(shown).right + reach);
    }
  }
}

/** The colours one on the other, as the browser paints them: any CSS colour, translucent or mixed, becomes one opaque pixel. */
function painted(colours: readonly string[]): [number, number, number] {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = [1, 1];
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  for (const colour of ["white", ...colours]) {
    pen.fillStyle = colour;
    pen.fillRect(0, 0, 1, 1);
  }
  const [r, g, b] = pen.getImageData(0, 0, 1, 1).data;
  return [r!, g!, b!];
}

/** What is painted behind an element's own content, from the page up to it. */
function groundsOf(el: Element): string[] {
  const grounds: string[] = [];
  for (let at: Element | null = el; at; at = at.parentElement) {
    grounds.unshift(getComputedStyle(at).backgroundColor);
  }
  return grounds;
}

/** WCAG's relative luminance of an opaque sRGB pixel. */
function luminance(pixel: readonly [number, number, number]) {
  const [r, g, b] = pixel.map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** The edge of `el` stands out from each of `grounds` by `ratio` or more (WCAG 2.2 § 1.4.11): axe measures text, never an edge. */
export async function expectEdgeSeen(el: Element, grounds: readonly Element[], ratio: number) {
  const { borderTopStyle, borderTopWidth, borderTopColor } = getComputedStyle(el);
  await expect(borderTopStyle).toBe("solid");
  await expect(parseFloat(borderTopWidth)).toBeGreaterThanOrEqual(1);
  for (const ground of grounds) {
    const behind = groundsOf(ground);
    const [edge, around] = [luminance(painted([...behind, borderTopColor])), luminance(painted(behind))];
    await expect((Math.max(edge, around) + 0.05) / (Math.min(edge, around) + 0.05)).toBeGreaterThanOrEqual(ratio);
  }
}
