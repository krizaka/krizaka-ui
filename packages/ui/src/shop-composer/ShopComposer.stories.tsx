import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import ComposerExample from "../../registry/examples/shop-composer/composer";

/** ShopComposer. Each story renders a named example of the registry (`registry/examples/shop-composer/*`). */
const meta = { title: "Primitives/ShopComposer", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

/** A page of nine sections is longer than the column: the column scrolls, and the look starts under the whole list, never over it. */
const listReadWhole: Story["play"] = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const listEnd = canvas.getByRole("button", { name: "Add a section" }).getBoundingClientRect().bottom;
  await expect(canvas.getByText("Look").closest("details")!.getBoundingClientRect().top).toBeGreaterThanOrEqual(listEnd);
};

export const Composer: Story = { render: () => <ComposerExample />, parameters: { viewportWidth: 1440 }, play: listReadWhole };
// On a phone: two steps — the list of sections, then the section — and the preview behind « View ».
export const ComposerPhone: Story = { render: () => <ComposerExample />, parameters: { phone: true, noOverflow: true }, play: listReadWhole };
