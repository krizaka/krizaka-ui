import type { Meta, StoryObj } from "@storybook/react-vite";
import { renderToStaticMarkup } from "react-dom/server";
import { expect } from "storybook/test";

import BinderExample from "../../registry/examples/tabs/binder";
import PillsExample from "../../registry/examples/tabs/pills";
import RoutesExample from "../../registry/examples/tabs/routes";
import SegmentedExample from "../../registry/examples/tabs/segmented";
import StepsExample from "../../registry/examples/tabs/steps";
import UnderlineExample from "../../registry/examples/tabs/underline";
import VerticalExample from "../../registry/examples/tabs/vertical";
import { Tabs } from "./tabs";

/**
 * `Tabs.Root/List/Trigger/Content` on Radix Tabs: roles, roving focus, automatic activation.
 * Each story renders a named example of the registry (`registry/examples/tabs/*`): the code ui.krizaka.com shows.
 */
const meta = {
  title: "Primitives/Tabs",
  component: Tabs.Root,
  decorators: [
    (Story, { parameters }) => (
      <div className={parameters.frame ?? "w-[28rem] max-w-full"}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs.Root>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Underline: Story = { render: () => <UnderlineExample /> };
export const Segmented: Story = { render: () => <SegmentedExample /> };
export const Pills: Story = { render: () => <PillsExample /> };
export const Vertical: Story = { render: () => <VerticalExample /> };
export const Routes: Story = { render: () => <RoutesExample /> };
// Binder dividers (#648): they scroll sideways in a narrow frame, the edges fading; at 360 px on a phone.
export const Binder: Story = { render: () => <BinderExample /> };
export const BinderPhone: Story = { render: () => <BinderExample />, parameters: { phone: true } };
/** Where a picker draws its words, its rule and the mark of its active tab (each tab's own; the gliding light needs a script). */
function drawing(picker: Element) {
  const list = picker.querySelector("[role=tablist]")!;
  const from = list.getBoundingClientRect();
  const { borderBottomWidth, borderRightWidth } = getComputedStyle(list);
  const mark = getComputedStyle(list.querySelector("[data-state=active]")!, "::after");
  return {
    rule: { borderBottomWidth, borderRightWidth },
    mark: { left: mark.left, right: mark.right, top: mark.top, bottom: mark.bottom, width: mark.width, height: mark.height },
    tabs: [...list.querySelectorAll("[role=tab]")].map((tab) => {
      const box = tab.getBoundingClientRect();
      const words = tab.firstElementChild!.getBoundingClientRect();
      return { x: words.x - from.x, y: box.y - from.y, width: box.width, height: box.height };
    }),
  };
}

// Steps of two lines: down beside the panel from 64rem, across above it at a phone's 360 px. The server's markup, which
// knows no width, is drawn as the live one: nothing moves at hydration.
export const Steps: Story = {
  render: () => <StepsExample />,
  parameters: { viewportWidth: 1280, frame: "w-[60rem] max-w-full" },
  play: async ({ canvasElement }) => {
    const live = canvasElement.querySelector("[data-variant]:has([role=tablist])")!;
    const server = document.createElement("div");
    server.innerHTML = renderToStaticMarkup(<StepsExample />);
    live.parentElement!.append(server);
    try {
      await expect(server.querySelector("[role=tablist]")).toHaveAttribute("data-orientation", "horizontal");
      await expect(drawing(server)).toEqual(drawing(live));
    } finally {
      server.remove();
    }
  },
};
export const Steps360: Story = { render: () => <StepsExample />, parameters: { viewportWidth: 360, noOverflow: true } };
