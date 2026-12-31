import type { Meta, StoryObj } from "@storybook/react-vite";

import NoticesExample from "../../../registry/examples/beta/plain-figures/notices";
import PlacesExample from "../../../registry/examples/beta/plain-figures/places";

/** PlainFigures, a trial (`@krizaka/ui/beta/plain-figures`). Each story renders a named example. */
const meta = { title: "Beta/PlainFigures", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Notices: Story = { render: () => <NoticesExample /> };
export const Places: Story = { render: () => <PlacesExample /> };
