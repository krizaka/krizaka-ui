import type { Meta, StoryObj } from "@storybook/react-vite";

import AsideAfterExample from "../../registry/examples/page-hero/aside-after";
import BuildingBlockExample from "../../registry/examples/page-hero/building-block";
import HubExample from "../../registry/examples/page-hero/hub";
import StackExample from "../../registry/examples/page-hero/stack";
import { PageHero } from "./page-hero";

/** Page hero — a page block. Each story renders a named example. */
const meta = {
  title: "Blocks/PageHero",
  component: PageHero,
} satisfies Meta<typeof PageHero>;
export default meta;

type Story = StoryObj;

export const BuildingBlock: Story = { render: () => <BuildingBlockExample /> };
export const Hub: Story = { render: () => <HubExample /> };
// The aside after the words: two columns from 75rem, one under that, and the same order at a phone's 360 px.
export const AsideAfter: Story = { render: () => <AsideAfterExample />, parameters: { viewportWidth: 1280, noOverflow: true } };
export const AsideAfter360: Story = { render: () => <AsideAfterExample />, parameters: { viewportWidth: 360, noOverflow: true } };
export const Stack: Story = { render: () => <StackExample /> };
