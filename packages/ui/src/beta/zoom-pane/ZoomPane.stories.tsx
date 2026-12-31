import type { Meta, StoryObj } from "@storybook/react-vite";

import FocusExample from "../../../registry/examples/beta/zoom-pane/focus";
import PlanExample from "../../../registry/examples/beta/zoom-pane/plan";

/** ZoomPane. Each story renders a named example of the registry (`registry/examples/beta/zoom-pane/*`). */
const meta = { title: "Beta/ZoomPane", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Plan: Story = { render: () => <PlanExample /> };
export const PlanPhone: Story = { render: () => <PlanExample />, parameters: { phone: true } };
export const Focus: Story = { render: () => <FocusExample /> };
