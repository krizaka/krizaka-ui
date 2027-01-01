import type { Meta, StoryObj } from "@storybook/react-vite";

import CardExample from "../../../registry/examples/beta/gate-lane/card";
import FileExample from "../../../registry/examples/beta/gate-lane/file";
import MistakesExample from "../../../registry/examples/beta/gate-lane/mistakes";

/** GateLane, a trial (`@krizaka/ui/beta/gate-lane`). Each story renders a named example. */
const meta = { title: "Beta/GateLane", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Mistakes: Story = { render: () => <MistakesExample /> };
export const MistakesPhone: Story = { ...Mistakes, parameters: phone };
export const File: Story = { render: () => <FileExample /> };
export const FilePhone: Story = { ...File, parameters: phone };
export const Card: Story = { render: () => <CardExample /> };
export const CardPhone: Story = { ...Card, parameters: phone };
