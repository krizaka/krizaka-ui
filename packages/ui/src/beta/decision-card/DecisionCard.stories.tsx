import type { Meta, StoryObj } from "@storybook/react-vite";

import OnHoldExample from "../../../registry/examples/beta/decision-card/on-hold";

/** DecisionCard, a trial (`@krizaka/ui/beta/decision-card`). Each story renders a named example. */
const meta = { title: "Beta/DecisionCard", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const OnHold: Story = { render: () => <OnHoldExample /> };
export const OnHoldPhone: Story = { ...OnHold, parameters: phone };
