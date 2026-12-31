import type { Meta, StoryObj } from "@storybook/react-vite";

import OnHoldExample from "../../../registry/examples/beta/decision-card/on-hold";

/** DecisionCard, a trial (`@krizaka/ui/beta/decision-card`). Each story renders a named example. */
const meta = { title: "Beta/DecisionCard", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const OnHold: Story = { render: () => <OnHoldExample /> };
