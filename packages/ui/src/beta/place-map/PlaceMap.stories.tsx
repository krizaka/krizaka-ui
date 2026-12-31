import type { Meta, StoryObj } from "@storybook/react-vite";

import StorageExample from "../../../registry/examples/beta/place-map/storage";

/** PlaceMap, a trial (`@krizaka/ui/beta/place-map`). Each story renders a named example. */
const meta = { title: "Beta/PlaceMap", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Storage: Story = { render: () => <StorageExample /> };
export const StoragePhone: Story = { ...Storage, parameters: phone };
