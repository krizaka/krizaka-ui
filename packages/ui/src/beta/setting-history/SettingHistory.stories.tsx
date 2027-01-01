import type { Meta, StoryObj } from "@storybook/react-vite";

import CardExample from "../../../registry/examples/beta/setting-history/card";
import RemindersExample from "../../../registry/examples/beta/setting-history/reminders";

/** SettingHistory, a trial (`@krizaka/ui/beta/setting-history`). Each story renders a named example. */
const meta = { title: "Beta/SettingHistory", tags: ["beta"], parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;
const phone = { phone: true, noOverflow: true };

export const Reminders: Story = { render: () => <RemindersExample /> };
export const RemindersPhone: Story = { ...Reminders, parameters: phone };
export const Card: Story = { render: () => <CardExample /> };
export const CardPhone: Story = { ...Card, parameters: phone };
