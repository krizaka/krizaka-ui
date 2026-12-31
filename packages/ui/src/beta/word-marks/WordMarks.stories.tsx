import type { Meta, StoryObj } from "@storybook/react-vite";

import ClaimsExample from "../../../registry/examples/beta/word-marks/claims";
import TitleExample from "../../../registry/examples/beta/word-marks/title";

/** WordMarks, a trial (`@krizaka/ui/beta/word-marks`). Each story renders a named example. */
const meta = { title: "Beta/WordMarks", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Title: Story = { render: () => <TitleExample /> };
export const Claims: Story = { render: () => <ClaimsExample /> };
