import type { Meta, StoryObj } from "@storybook/react-vite";

import BackdropExample from "../../registry/examples/page/backdrop";
import FactsExample from "../../registry/examples/page/facts";
import FactsMeasuredExample from "../../registry/examples/page/facts-measured";
import FrameExample from "../../registry/examples/page/frame";
import KraftExample from "../../registry/examples/page/kraft";
import PapersExample from "../../registry/examples/page/papers";
import SectionsExample from "../../registry/examples/page/sections";
import SplitExample from "../../registry/examples/page/split";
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
