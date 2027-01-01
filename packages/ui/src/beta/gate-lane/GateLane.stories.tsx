import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import CardExample from "../../../registry/examples/beta/gate-lane/card";
import FileExample from "../../../registry/examples/beta/gate-lane/file";
import MistakesExample from "../../../registry/examples/beta/gate-lane/mistakes";

/** GateLane, a trial (`@krizaka/ui/beta/gate-lane`). Each story renders a named example. */
const meta = { title: "Beta/GateLane", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Mistakes: Story = { render: () => <MistakesExample /> };
export const MistakesPhone: Story = { ...Mistakes, parameters: phone };
export const File: Story = { render: () => <FileExample /> };
export const FilePhone: Story = { ...File, parameters: phone };
/** Where the letters of an element are, not its box: a name that leaves its column is seen. */
const letters = (element: Element) => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
};
/** At each width the card can have, no name of a check covers another, and nothing scrolls sideways. */
const namesApart: Story["play"] = async ({ canvasElement }) => {
  const lane = canvasElement.querySelector<HTMLElement>(".kz-lane")!;
  for (const width of [288, 320, 480, 859, 861, 900, 1024, 1440]) {
    lane.style.width = `${width}px`;
    const names = [...lane.querySelectorAll(".kz-lane-zone b")].map(letters);
    await expect(names).toHaveLength(4);
    for (const [i, name] of names.slice(1).entries()) {
      const before = names[i]!;
      await expect(name.left >= before.right || name.top >= before.bottom, `the names ${i + 1} and ${i + 2} at ${width} px`).toBe(true);
    }
    await expect(lane.scrollWidth, `the card at ${width} px`).toBeLessThanOrEqual(width);
  }
  lane.style.width = "";
};

export const Card: Story = { render: () => <CardExample />, play: namesApart };
export const CardPhone: Story = { render: Card.render, parameters: phone };
