import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import HomeExample from "../../../registry/examples/beta/journey-scene/home";
import JourneyExample from "../../../registry/examples/beta/journey-scene/journey";
import ReadingExample from "../../../registry/examples/beta/journey-scene/reading";

/** JourneyScene, a trial (`@krizaka/ui/beta/journey-scene`). Each story renders a named example. */
const meta = { title: "Beta/JourneyScene", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

/** The landscape is a file of its own, fetched when the scene is near: the picture is taken once it is drawn. */
const drawn: Story["play"] = async ({ canvasElement }) => {
  await waitFor(() => expect(canvasElement.querySelector("canvas[data-drawn]")).not.toBeNull(), { timeout: 15_000 });
};
const phone = { phone: true, noOverflow: true };

export const Journey: Story = { render: () => <JourneyExample />, play: drawn };
export const JourneyPhone: Story = { ...Journey, parameters: phone };
export const Reading: Story = { render: () => <ReadingExample />, play: drawn };
export const ReadingPhone: Story = { ...Reading, parameters: phone };
/** In a product's register, as its home shows it. */
export const Home: Story = { render: () => <div data-surface="product"><HomeExample /></div>, play: drawn };
export const HomePhone: Story = { ...Home, parameters: phone };
