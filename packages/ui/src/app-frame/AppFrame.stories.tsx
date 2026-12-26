import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import AdminExample from "../../registry/examples/app-frame/admin";
import AppExample from "../../registry/examples/app-frame/app";
import HelpExample from "../../registry/examples/app-frame/help";
import TouchExample from "../../registry/examples/app-frame/touch";

/** App frame — the one signed-in frame. Each story renders a named example; the phone story is the tab bar. */
const meta = { title: "Layouts/AppFrame", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const App: Story = { render: () => <AppExample /> };
/** The same frame on a phone (390 × 844): the rail is the tab bar, the top bar carries the mark and the account. */
export const AppPhone: Story = { render: () => <AppExample />, parameters: { phone: true } };
export const Admin: Story = { render: () => <AdminExample /> };
export const AdminPhone: Story = { render: () => <AdminExample />, parameters: { phone: true } };
/** `touchTargets`: every control of the frame at 44 x 44 px or more. */
export const TouchTargets: Story = { render: () => <TouchExample /> };
export const TouchTargetsPhone: Story = { render: () => <TouchExample />, parameters: { phone: true } };
/** `help`: « ? Aide » in the top bar from 1024 px, the same link in the account menu. */
export const Help: Story = { render: () => <HelpExample /> };
/** The narrowest phone with everything the bar can hold: « ? » is whole, on screen and 44 px, and the product's name is still read. */
export const HelpPhone360: Story = {
  render: () => <HelpExample />,
  parameters: { viewportWidth: 360, noOverflow: true },
  play: async ({ canvasElement }) => {
    const bar = within(within(canvasElement).getByRole("banner"));
    const help = bar.getByRole("link", { name: "Aide (nouvel onglet)" }).getBoundingClientRect();
    await expect(help.width).toBeGreaterThanOrEqual(44);
    await expect(help.height).toBeGreaterThanOrEqual(44);
    const name = bar.getByText("Folioviv");
    await expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth);
  },
};
