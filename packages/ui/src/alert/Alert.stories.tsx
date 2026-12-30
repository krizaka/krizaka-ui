import { expect } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";

import DangerExample from "../../registry/examples/alert/danger";
import LongButtonExample from "../../registry/examples/alert/long-button";
import InfoExample from "../../registry/examples/alert/info";
import SuccessExample from "../../registry/examples/alert/success";
import TitleOnlyExample from "../../registry/examples/alert/title-only";
import WarningExample from "../../registry/examples/alert/warning";
import { Alert } from "./alert";

/**
 * A message in the flow of the page: `tone` info · success · warning · danger, an `icon` slot, a `title`, the text, an
 * `action`. danger and warning are `role="alert"`, info and success `role="status"`. Each story renders a named
 * example of the registry (`registry/examples/alert/*`): the code ui.krizaka.com shows.
 */
const meta = {
  title: "Primitives/Alert",
  component: Alert,
  args: { title: "New payout schedule" },
  decorators: [
    (Story) => (
      <div className="w-[32rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = { render: () => <InfoExample /> };
export const Success: Story = { render: () => <SuccessExample /> };
export const Warning: Story = { render: () => <WarningExample /> };
export const Danger: Story = { render: () => <DangerExample /> };
export const TitleOnly: Story = { render: () => <TitleOnlyExample /> };

/** On a phone the long button drops under the text, aligned with it: nothing overflows, in light and dark. */
export const LongButtonPhone: Story = {
  render: () => <LongButtonExample />,
  decorators: [
    (Story) => (
      <div className="w-[390px] max-w-full" data-testid="phone">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const alert = canvasElement.querySelector<HTMLElement>("[data-tone]");
    const button = alert?.querySelector("button");
    const text = alert?.querySelector("p");
    if (!alert || !button || !text) {
      throw new Error("The alert, its text and its button must render.");
    }
    expect(alert.scrollWidth).toBeLessThanOrEqual(alert.clientWidth);
    expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(alert.getBoundingClientRect().right);
    expect(button.getBoundingClientRect().top).toBeGreaterThanOrEqual(text.getBoundingClientRect().bottom);
  },
};
