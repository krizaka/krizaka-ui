import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import AnnotatedExample from "../../registry/examples/code-block/annotated";
import BackdropExample from "../../registry/examples/page/backdrop";
import FactsExample from "../../registry/examples/page/facts";
import FactsMeasuredExample from "../../registry/examples/page/facts-measured";
import FrameExample from "../../registry/examples/page/frame";
import KraftExample from "../../registry/examples/page/kraft";
import PapersExample from "../../registry/examples/page/papers";
import SectionsExample from "../../registry/examples/page/sections";
import SplitExample from "../../registry/examples/page/split";
import CompanyExample from "../../registry/examples/site-footer/company";
import { Page } from "./page";

/** Page — a page block. Each story renders a named example. */
const meta = {
  title: "Blocks/Page",
  component: Page,
} satisfies Meta<typeof Page>;
export default meta;

type Story = StoryObj;

export const Sections: Story = { render: () => <SectionsExample /> };
export const Backdrop: Story = { render: () => <BackdropExample /> };
export const Frame: Story = { render: () => <FrameExample /> };
export const Facts: Story = { render: () => <FactsExample /> };
export const FactsMeasured: Story = { render: () => <FactsMeasuredExample /> };
// The measured facts read at a phone's 360 px: nothing sticks out of the page or of the story (axe audits both themes).
export const FactsMeasured360: Story = { render: () => <FactsMeasuredExample />, parameters: { viewportWidth: 360, noOverflow: true, contain: true } };
export const Papers: Story = { render: () => <PapersExample /> };
export const Kraft: Story = { render: () => <KraftExample /> };
// The heading beside its content from 64rem, above it at a phone's 360 px.
export const Split: Story = { render: () => <SplitExample />, parameters: { viewportWidth: 1280 } };
export const Split360: Story = { render: () => <SplitExample />, parameters: { viewportWidth: 360, noOverflow: true } };
/** The smallest text drawn in `root`, in px; a drawing (an SVG) is not read. */
function smallestText(root: HTMLElement) {
  const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, (node) =>
    node.textContent?.trim() && !node.parentElement?.closest("svg, script, style") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  );
  const sizes: number[] = [];
  while (texts.nextNode()) {
    sizes.push(Number.parseFloat(getComputedStyle(texts.currentNode.parentElement!).fontSize));
  }
  return Math.min(...sizes);
}
// A site's page says `data-reading="site"`: nothing of it is under 14 px. The same blocks keep their sizes without it.
export const Reading: Story = {
  render: () => (
    <div data-reading="site" className="grid gap-10">
      <FactsMeasuredExample />
      <AnnotatedExample />
      <CompanyExample />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const page = canvasElement.querySelector<HTMLElement>("[data-reading]")!;
    await expect(smallestText(page)).toBeGreaterThanOrEqual(14);
    page.removeAttribute("data-reading");
    await expect(smallestText(page)).toBeLessThan(14);
    page.setAttribute("data-reading", "site");
  },
};
export const Reading360: Story = { render: Reading.render, parameters: { viewportWidth: 360, noOverflow: true } };
