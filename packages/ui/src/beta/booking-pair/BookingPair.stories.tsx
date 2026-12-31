import type { Meta, StoryObj } from "@storybook/react-vite";

import SalonExample from "../../../registry/examples/beta/booking-pair/salon";

/** BookingPair, a trial (`@krizaka/ui/beta/booking-pair`). Each story renders a named example. */
const meta = { title: "Beta/BookingPair", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const desk = { viewportWidth: 1440, noOverflow: true };
const phone = { phone: true, noOverflow: true };

export const Salon: Story = { render: () => <SalonExample />, parameters: desk };
export const SalonPhone: Story = { ...Salon, parameters: phone };
