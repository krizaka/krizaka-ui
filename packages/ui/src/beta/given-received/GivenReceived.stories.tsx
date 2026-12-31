import type { Meta, StoryObj } from "@storybook/react-vite";

import LeasesExample from "../../../registry/examples/beta/given-received/leases";
import SingleExample from "../../../registry/examples/beta/given-received/single";

/** GivenReceived, a trial (`@krizaka/ui/beta/given-received`). Each story renders a named example. */
const meta = { title: "Beta/GivenReceived", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Leases: Story = { render: () => <LeasesExample /> };
export const LeasesPhone: Story = { ...Leases, parameters: phone };
export const Single: Story = { render: () => <SingleExample /> };
export const SinglePhone: Story = { ...Single, parameters: phone };
