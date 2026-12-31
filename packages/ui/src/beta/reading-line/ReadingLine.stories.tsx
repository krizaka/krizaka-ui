import type { Meta, StoryObj } from "@storybook/react-vite";

import DatesExample from "../../../registry/examples/beta/reading-line/dates";
import RolesExample from "../../../registry/examples/beta/reading-line/roles";

/** ReadingLine, a trial (`@krizaka/ui/beta/reading-line`). Each story renders a named example. */
const meta = { title: "Beta/ReadingLine", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Roles: Story = { render: () => <RolesExample /> };
export const Dates: Story = { render: () => <DatesExample /> };
