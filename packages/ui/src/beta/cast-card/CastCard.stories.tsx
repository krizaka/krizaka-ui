import type { Meta, StoryObj } from "@storybook/react-vite";

import CastExample from "../../../registry/examples/beta/cast-card/cast";
import RolesExample from "../../../registry/examples/beta/cast-card/roles";

/** CastCard, a trial (`@krizaka/ui/beta/cast-card`). Each story renders a named example. */
const meta = { title: "Beta/CastCard", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Cast: Story = { render: () => <CastExample /> };
export const CastPhone: Story = { ...Cast, parameters: phone };
export const Roles: Story = { render: () => <RolesExample /> };
export const RolesPhone: Story = { ...Roles, parameters: phone };
