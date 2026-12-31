import type { Meta, StoryObj } from "@storybook/react-vite";

import JourneyExample from "../../../registry/examples/beta/journey-scene/journey";
import ReadingExample from "../../../registry/examples/beta/journey-scene/reading";

/** JourneyScene, a trial (`@krizaka/ui/beta/journey-scene`). Each story renders a named example. */
const meta = { title: "Beta/JourneyScene", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Journey: Story = { render: () => <JourneyExample /> };
export const Reading: Story = { render: () => <ReadingExample /> };
