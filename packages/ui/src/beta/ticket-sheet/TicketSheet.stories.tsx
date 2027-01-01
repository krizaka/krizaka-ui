import type { Meta, StoryObj } from "@storybook/react-vite";

import SheetExample from "../../../registry/examples/beta/ticket-sheet/sheet";

/** TicketSheet, a trial (`@krizaka/ui/beta/ticket-sheet`). Each story renders a named example. */
const meta = { title: "Beta/TicketSheet", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Sheet: Story = { render: () => <SheetExample /> };
export const SheetPhone: Story = { ...Sheet, parameters: phone };
