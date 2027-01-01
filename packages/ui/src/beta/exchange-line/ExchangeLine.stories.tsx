import type { Meta, StoryObj } from "@storybook/react-vite";

import ExchangesExample from "../../../registry/examples/beta/exchange-line/exchanges";

/** ExchangeLine, a trial (`@krizaka/ui/beta/exchange-line`). Each story renders a named example. */
const meta = { title: "Beta/ExchangeLine", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Exchanges: Story = { render: () => <ExchangesExample /> };
export const ExchangesPhone: Story = { ...Exchanges, parameters: phone };
