import type { Meta, StoryObj } from "@storybook/react-vite";

import BookingExample from "../../../registry/examples/beta/step-transition/booking";
import WeekExample from "../../../registry/examples/beta/step-transition/week";

/** StepTransition, a trial (`@krizaka/ui/beta/step-transition`). Each story renders a named example, at rest on its first step. */
const meta = { title: "Beta/StepTransition", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Booking: Story = { render: () => <BookingExample /> };
export const Week: Story = { render: () => <WeekExample /> };
