import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import PrivacyExample from "../../registry/examples/legal-page/privacy";
import { LegalPage } from "./legal-page";

/** Legal page — a page template. Each story renders a named example, on a desktop and on a phone. */
const meta = {
  title: "Templates/LegalPage",
  component: LegalPage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LegalPage>;
export default meta;

type Story = StoryObj;

export const Privacy: Story = { render: () => <PrivacyExample /> };
/** On a phone (390 × 844). */
export const PrivacyPhone: Story = { render: () => <PrivacyExample />, parameters: { phone: true } };

/** A margin a product sets on a paragraph or a list through a class is kept (the prose spacing sits under the utilities). */
export const ClassMargin: Story = {
  render: () => (
    <LegalPage
      title="Terms"
      tocLabel="On this page"
      sections={[{ id: "use", title: "Use", children: (<><p className="mb-8">Spaced.</p><ul className="mb-0"><li>One</li></ul></>) }]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(getComputedStyle(canvas.getByText("Spaced.")).marginBottom).toBe("32px");
    await expect(getComputedStyle(canvas.getByText("One").closest("ul") as Element).marginBottom).toBe("0px");
  },
};
