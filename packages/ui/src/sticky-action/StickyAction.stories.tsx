import type { Meta, StoryObj } from "@storybook/react-vite";

import HideWhileVisibleExample from "../../registry/examples/sticky-action/hide-while-visible";
import PhoneExample from "../../registry/examples/sticky-action/phone";
import PhoneSummaryExample from "../../registry/examples/sticky-action/phone-summary";

/** StickyAction. Each story renders a named example of the registry (`registry/examples/sticky-action/*`). */
const meta = { title: "Primitives/StickyAction", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Phone: Story = { render: () => <PhoneExample />, parameters: { phone: true } };
export const PhoneSummary: Story = { render: () => <PhoneSummaryExample />, parameters: { viewportWidth: 360, noOverflow: true } };
export const HideWhileVisible: Story = { render: () => <HideWhileVisibleExample />, parameters: { phone: true } };
