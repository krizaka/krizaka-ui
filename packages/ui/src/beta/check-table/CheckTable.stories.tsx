import type { Meta, StoryObj } from "@storybook/react-vite";

import ChecksExample from "../../../registry/examples/beta/check-table/checks";

/** CheckTable, a trial (`@krizaka/ui/beta/check-table`). Each story renders a named example. */
const meta = { title: "Beta/CheckTable", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Checks: Story = { render: () => <ChecksExample /> };
export const ChecksPhone: Story = { ...Checks, parameters: phone };
