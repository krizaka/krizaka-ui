import type { Meta, StoryObj } from "@storybook/react-vite";

import MistakesExample from "../../../registry/examples/beta/gate-lane/mistakes";
import FileExample from "../../../registry/examples/beta/gate-lane/file";

/** GateLane, a trial (`@krizaka/ui/beta/gate-lane`). Each story renders a named example. */
const meta = { title: "Beta/GateLane", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Mistakes: Story = { render: () => <MistakesExample /> };
export const File: Story = { render: () => <FileExample /> };
