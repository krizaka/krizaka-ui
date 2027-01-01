import type { Meta, StoryObj } from "@storybook/react-vite";

import DeparturesExample from "../../../registry/examples/beta/departures-board/departures";

/** DeparturesBoard, a trial (`@krizaka/ui/beta/departures-board`). Each story renders a named example. */
const meta = { title: "Beta/DeparturesBoard", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Departures: Story = { render: () => <DeparturesExample /> };
export const DeparturesPhone: Story = { ...Departures, parameters: phone };
