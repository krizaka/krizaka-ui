import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import CliExample from "../../registry/examples/docs-article-page/cli";
import FaqExample from "../../registry/examples/docs-article-page/faq";
import SectionsExample from "../../registry/examples/docs-article-page/sections";
import { DocsArticlePage } from "./docs-article-page";

/** Docs article page — a page template. Each story renders a named example, on a desktop and on a phone. */
const meta = {
  title: "Templates/DocsArticlePage",
  component: DocsArticlePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DocsArticlePage>;
export default meta;

type Story = StoryObj;

export const Cli: Story = { render: () => <CliExample /> };
/** On a phone (390 × 844). */
export const CliPhone: Story = { render: () => <CliExample />, parameters: { phone: true } };
export const Faq: Story = { render: () => <FaqExample /> };
/** On a phone (390 × 844). */
export const FaqPhone: Story = { render: () => <FaqExample />, parameters: { phone: true } };

/** Measured in the browser: the article's content sits in `<section>`s, and the spacing still reaches inside them. */
async function measureSections(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const h2 = canvas.getByRole("heading", { level: 2, name: "Install" });
  const p = canvasElement.querySelector(".kz-tpl-prose section p") as HTMLElement;
  const steps = canvas.getByRole("list", { name: "Steps" });
  await expect(parseFloat(getComputedStyle(h2).marginTop)).toBeGreaterThan(0);
  await expect(parseFloat(getComputedStyle(p).marginBottom)).toBeGreaterThan(0);
  await expect(getComputedStyle(steps).listStyleType).toBe("decimal");
  await expect(within(steps).getAllByRole("listitem")).toHaveLength(3);
}
export const Sections: Story = { render: () => <SectionsExample />, play: ({ canvasElement }) => measureSections(canvasElement) };
/** On a phone (390 × 844). */
export const SectionsPhone: Story = { render: () => <SectionsExample />, parameters: { phone: true }, play: ({ canvasElement }) => measureSections(canvasElement) };
/** On a laptop (1440). */
export const SectionsWide: Story = { render: () => <SectionsExample />, parameters: { viewportWidth: 1440 }, play: ({ canvasElement }) => measureSections(canvasElement) };
