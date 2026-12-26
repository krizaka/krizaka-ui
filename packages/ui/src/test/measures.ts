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
