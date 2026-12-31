import type { Meta, StoryObj } from "@storybook/react-vite";

import OrdersExample from "../../../registry/examples/beta/stage-track/orders";

/** StageTrack. Each story renders a named example of the registry (`registry/examples/beta/stage-track/*`). */
const meta = { title: "Beta/StageTrack", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Orders: Story = { render: () => <OrdersExample /> };
export const OrdersPhone: Story = { render: () => <OrdersExample />, parameters: { phone: true } };
