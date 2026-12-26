import type { Meta, StoryObj } from "@storybook/react-vite";

import DocumentsExample from "../../../registry/examples/beta/list-shift/documents";
import RunsExample from "../../../registry/examples/beta/list-shift/runs";

/** ListShift, a trial (`@krizaka/ui/beta/list-shift`). Each story renders a named example, at rest. */
const meta = { title: "Beta/ListShift", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Documents: Story = { render: () => <DocumentsExample /> };
export const Runs: Story = { render: () => <RunsExample /> };
