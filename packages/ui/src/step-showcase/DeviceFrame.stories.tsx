import type { Meta, StoryObj } from "@storybook/react-vite";

import BrowserVsDesktopExample from "../../registry/examples/step-showcase/browser-vs-desktop";
import RatioExample from "../../registry/examples/step-showcase/ratio";

/** The frame a recording plays in: a phone, a browser (address field) or a macOS window (title bar); the screen takes the content's ratio. */
const meta = { title: "DeviceFrame", parameters: { layout: "padded" } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const BrowserVsDesktop: Story = { render: () => <BrowserVsDesktopExample /> };
export const Ratio: Story = { render: () => <RatioExample /> };
